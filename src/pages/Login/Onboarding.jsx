import { useMemo, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import Sidebar from '../../core/components/Sidebar';
import SectionForm from '../../core/components/SectionForm';
import ProgressBar from '../../core/components/ProgressBar';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function showError(message) {
	if (toast && typeof toast.error === 'function') {
		toast.error(message, { autoClose: 5000 });
		return;
	}
	alert(message);
}

function showSuccess(message) {
	if (toast && typeof toast.success === 'function') {
		toast.success(message, { autoClose: 3000 });
		return;
	}
}

const sections = [
	{
		id: 'official-contact-details',
		label: 'Official Contact Details',
		description:
			'Please provide official email addresses, customer support numbers, and details of support channels used (e.g., live chat, Twitter DMs, etc.).',
		ctaLabel: 'Save and Continue',
		fields: [
			{
				key: 'email',
				label: 'Official Emails',
				placeholder: 'Enter your email',
			},
			{
				key: 'number',
				label: 'Customer Care Numbers',
				placeholder: 'Enter your number',
				type: 'tel',
			},
			{
				key: 'channels',
				label: 'Support Channels',
				placeholder: 'Enter your channels',
			},
			{
				key: 'company',
				label: 'Company Name',
				placeholder: 'Enter your Company Name',
			},
			{
				key: 'domain',
				label: 'Domain Name',
				placeholder: 'Enter your domain',
			},
		],
	},
	{
		id: 'trademarks',
		label: 'Trademarks',
		description:
			'List your registered trademarks and corresponding logo file names (you can provide the actual logos separately via email).',
		ctaLabel: 'Save and Continue',
		fields: [
			{
				key: 'logos',
				label: 'Logos',
				placeholder: 'Upload image',
				action: 'upload',
			},
			{ key: 'names', label: 'Trademarked Names', placeholder: 'Enter name' },
		],
	},
	{
		id: 'brand-names',
		label: 'Brand and Product Names',
		description:
			'Mention all known brand names and their respective products or services to monitor for impersonation or misuse.',
		ctaLabel: 'Save and Continue',
		fields: [
			{ key: 'brand', label: 'Brand Names', placeholder: 'Enter name' },
			{ key: 'product', label: 'Product Names', placeholder: 'Enter name' },
		],
	},
	{
		id: 'keywords',
		label: 'Keywords',
		description:
			'Include relevant brand-related keywords, phrases, product names, or variations that could be used in scams or frauds.',
		ctaLabel: 'Save and Continue',
		fields: [{ key: 'keyword', label: 'Keywords', placeholder: 'Enter name' }],
	},
	{
		id: 'domains',
		label: 'Domains',
		description:
			'Provide your main domains and any associated subdomains used for hosting, login, marketing, or customer support.',
		ctaLabel: 'Save and Continue',
		fields: [
			{ key: 'domain', label: 'Domains', placeholder: 'Enter name' },
			{ key: 'sub', label: 'Subdomains', placeholder: 'Enter name' },
		],
	},
	{
		id: 'social-media',
		label: 'Social Media Accounts',
		description:
			'List all official social media accounts with usernames, URLs, and platform names (e.g., Twitter, Instagram, Facebook).',
		ctaLabel: 'Save and Continue',
		fields: [
			{ key: 'username', label: 'Username', placeholder: 'Enter username' },
			{ key: 'url', label: 'URL', placeholder: 'Enter link', type: 'url' },
			{
				key: 'platform',
				label: 'Platform',
				placeholder: 'Platform',
				variant: 'badge',
			},
		],
	},
	{
		id: 'emails',
		label: 'Emails',
		description:
			'Add any internal or external-facing email addresses that represent your brand, including those used by employees or vendors.',
		ctaLabel: 'Save and Continue',
		fields: [{ key: 'email', label: 'Emails', placeholder: 'Enter name' }],
	},
	{
		id: 'phone-numbers',
		label: 'Phone Numbers',
		description:
			'Provide all official phone numbers used for support, communication, or business purposes.',
		ctaLabel: 'Save and Continue',
		fields: [
			{
				key: 'phone',
				label: 'Phone Numbers',
				placeholder: 'Enter name',
				type: 'tel',
			},
		],
	},
	{
		id: 'android-apps',
		label: 'Android Apps',
		description:
			'Share all Android applications published by your company including links, package names, and current versions.',
		ctaLabel: 'Save and Continue',
		fields: [
			{ key: 'app', label: 'App Name', placeholder: 'Enter name' },
			{ key: 'url', label: 'URL', placeholder: 'Enter link', type: 'url' },
			{ key: 'package', label: 'Package Name', placeholder: 'Enter name' },
			{ key: 'platform', label: 'Platform', placeholder: 'Enter platform' },
			{ key: 'version', label: 'Version', placeholder: 'Enter version' },
		],
	},
	{
		id: 'vendors',
		label: 'Official Vendors and Affiliates',
		description:
			'List all officially authorized vendors, affiliates, and partners who represent your brand in any capacity.',
		ctaLabel: 'Submit',
		fields: [
			{ key: 'vendor', label: 'Vendor Names', placeholder: 'Enter name' },
			{
				key: 'affiliate',
				label: 'Affiliate or Subsidiaries Names',
				placeholder: 'Enter name',
			},
			{ key: 'partner', label: 'Partners Names', placeholder: 'Enter name' },
		],
	},
];

function Onboarding() {
	const { user } = useSelector((state) => state.auth);
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const [activeId, setActiveId] = useState(sections[0].id);
	const [completed, setCompleted] = useState([]);
	const [saving, setSaving] = useState(false);
	const [profileId, setProfileId] = useState(null);
	const [companyData, setCompanyData] = useState({ company: '', domain: '' });
	const [fieldErrors, setFieldErrors] = useState({}); // ✅ Add error state
	const formRef = useRef(null);

	// backend base URL
	const BACKEND =
		import.meta.env.VITE_REACT_URL ||
		'https://blackfence.test.saptanglabs.com/blackfence-api/';

	const activeSection = useMemo(
		() => sections.find((section) => section.id === activeId) ?? sections[0],
		[activeId]
	);
	const progressPct = Math.round((completed.length / sections.length) * 100);

	const canNavigateTo = (sectionId) => {
		const firstIncompleteIndex = sections.findIndex(
			(s) => !completed.includes(s.id)
		);
		if (firstIncompleteIndex === -1) return true;
		const targetIndex = sections.findIndex((s) => s.id === sectionId);
		return targetIndex <= firstIncompleteIndex;
	};

	// Accept either a normal form submit event or validated form values
	async function saveSection(e, formValues) {
		e && e.preventDefault && e.preventDefault();

		// ✅ Clear previous errors
		setFieldErrors({});

		let payload;

		// Process form values from react-hook-form
		if (formValues && Array.isArray(formValues.entries)) {
			payload = formValues.entries;
		} else {
			// Fallback for non-RHF forms
			if (!formRef.current) return;
			const form = formRef.current;
			const data = new FormData(form);

			const keys = Array.from(data.keys());
			const entryPattern = /^(.+?)-(.+)$/;
			const entriesMap = {};
			let hasNamespaced = false;

			for (const k of keys) {
				const m = k.match(entryPattern);
				if (m) {
					hasNamespaced = true;
					const [, eid, fkey] = m;
					entriesMap[eid] = entriesMap[eid] || {};
					entriesMap[eid][fkey] = data.get(k) ?? '';
				}
			}

			if (hasNamespaced) {
				payload = Object.entries(entriesMap).map(([id, values]) => ({
					id,
					values,
				}));
			} else {
				payload = {};
				for (const field of activeSection.fields) {
					payload[field.key] = data.get(field.key) ?? '';
				}
			}
		}

		console.log('Raw payload before processing:', payload);

		setSaving(true);

		try {
			// Build backend payload - ALWAYS include company_name and domain_name
			const profilePayload = {
				profile_id: profileId || null,
				user_id: user?.user_id || null,
				company_name: companyData.company || '',
				domain_name: companyData.domain || '',
			};

			// ✅ Check if this is the last section
			const isLastSection = activeSection.id === 'vendors';

			// ✅ Add onboarding_status for the last section
			if (isLastSection) {
				profilePayload.onboarding_status = 'completed';
			}

			// Section-specific fields
			switch (activeSection.id) {
				case 'official-contact-details': {
					const firstEntry = Array.isArray(payload) ? payload[0] : payload;

					const company =
						firstEntry.values?.company || firstEntry.company || '';
					const domain = firstEntry.values?.domain || firstEntry.domain || '';

					// Store company data for future sections
					setCompanyData({ company, domain });

					profilePayload.company_name = company;
					profilePayload.domain_name = domain;

					profilePayload.official_contact_details = {
						email: firstEntry.values?.email || firstEntry.email || '',
						number: firstEntry.values?.number || firstEntry.number || '',
						channels: firstEntry.values?.channels || firstEntry.channels || '',
					};
					break;
				}
				case 'trademarks': {
					const entries = Array.isArray(payload) ? payload : [payload];
					profilePayload.trademarks = entries.map((e) => {
						const logoId = e.values?.logos || e.logos || '';
						const trademarkedName = e.values?.names || e.names || '';

						// Validation: logo_id should be populated at this point
						if (!logoId || logoId.trim() === '') {
							throw new Error(
								'Please upload a logo for all trademarks before saving'
							);
						}

						return {
							trademarked_name: trademarkedName,
							logo_id: logoId,
						};
					});
					break;
				}
				case 'brand-names': {
					const entries = Array.isArray(payload) ? payload : [payload];
					profilePayload.brand_names = entries.map((e) => ({
						brand_name: e.values?.brand || e.brand || '',
						product_name: e.values?.product || e.product || '',
					}));
					break;
				}
				case 'keywords': {
					const entries = Array.isArray(payload) ? payload : [payload];
					profilePayload.keywords = entries.map(
						(e) => e.values?.keyword || e.keyword || ''
					);
					break;
				}
				case 'domains': {
					const entries = Array.isArray(payload) ? payload : [payload];
					profilePayload.domains = entries.map((e) => ({
						domain: e.values?.domain || e.domain || '',
						subdomain: e.values?.sub || e.sub || '',
					}));
					break;
				}
				case 'social-media': {
					const entries = Array.isArray(payload) ? payload : [payload];
					profilePayload.social_accounts = entries.map((e) => ({
						username: e.values?.username || e.username || '',
						url: e.values?.url || e.url || '',
						platform: e.values?.platform || e.platform || '',
					}));
					break;
				}
				case 'emails': {
					const entries = Array.isArray(payload) ? payload : [payload];
					profilePayload.emails = entries.map(
						(e) => e.values?.email || e.email || ''
					);
					break;
				}
				case 'phone-numbers': {
					const entries = Array.isArray(payload) ? payload : [payload];
					profilePayload.phone_numbers = entries.map(
						(e) => e.values?.phone || e.phone || ''
					);
					break;
				}
				case 'android-apps': {
					const entries = Array.isArray(payload) ? payload : [payload];
					profilePayload.android_apps = entries.map((e) => ({
						app_name: e.values?.app || e.app || '',
						url: e.values?.url || e.url || '',
						package_name: e.values?.package || e.package || '',
						platform: e.values?.platform || e.platform || '',
						version: e.values?.version || e.version || '',
					}));
					break;
				}
				case 'vendors': {
					const entries = Array.isArray(payload) ? payload : [payload];
					profilePayload.vendors_and_affiliates = entries.map((e) => ({
						vendor_name: e.values?.vendor || e.vendor || '',
						affiliate_or_subsidiary_name:
							e.values?.affiliate || e.affiliate || '',
						partner_name: e.values?.partner || e.partner || '',
					}));
					break;
				}
				default:
					profilePayload[activeSection.id] = payload;
			}

			console.log('Sending payload:', JSON.stringify(profilePayload, null, 2));

			// Send to backend
			const res = await fetch(`${BACKEND}profile/`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(profilePayload),
			});

			if (!res.ok) {
				const errorData = await res.json().catch(() => null);

				console.log('❌ API Error Response:', {
					status: res.status,
					errorData,
				});

				// ✅ Handle validation errors (422)
				if (res.status === 422 && errorData?.detail) {
					const details = errorData.detail;

					// FastAPI validation errors format
					if (Array.isArray(details)) {
						const errors = {};
						details.forEach((err) => {
							// err.loc is array like ["body", "email"]
							const fieldName = err.loc[err.loc.length - 1];
							errors[fieldName] = err.msg;
						});
						console.log('📝 Field errors set:', errors);
						setFieldErrors(errors);
						showError('Please fix the validation errors');
						return;
					} else if (typeof details === 'string') {
						showError(details);
						return;
					}
				}

				// ✅ Handle 409 Conflict and other errors
				let errorMessage = '';

				if (errorData?.detail) {
					// Handle detail as string or object
					if (typeof errorData.detail === 'string') {
						errorMessage = errorData.detail;
					} else if (errorData.detail.message) {
						errorMessage = errorData.detail.message;
					} else {
						errorMessage = JSON.stringify(errorData.detail);
					}
				} else if (errorData?.message) {
					errorMessage = errorData.message;
				} else if (errorData?.error) {
					errorMessage = errorData.error;
				} else {
					errorMessage = `Request failed with status ${res.status}`;
				}

				console.log('🚨 Showing error:', errorMessage);
				// ✅ Show the error immediately and stop execution
				showError(errorMessage);
				return; // Don't throw, just return to prevent further processing
			}

			const json = await res.json();
			if (json?.profile_id) {
				// Handle both nested {id: "..."} and direct string formats
				const newProfileId =
					typeof json.profile_id === 'object' && json.profile_id.id
						? json.profile_id.id
						: json.profile_id;
				setProfileId(newProfileId);
			}

			// ✅ Clear errors on success
			setFieldErrors({});

			// Mark section as completed and show success
			setCompleted((prev) =>
				prev.includes(activeSection.id) ? prev : [...prev, activeSection.id]
			);
			showSuccess(`${activeSection.label} saved`);

			// ✅ Handle last section completion
			if (isLastSection) {
				// Update user data in localStorage
				const userData = JSON.parse(localStorage.getItem('userData') || '{}');
				userData.onboarding = true;
				localStorage.setItem('userData', JSON.stringify(userData));

				// Update Redux state
				dispatch({
					type: 'auth/updateOnboarding',
					payload: { onboarding: true },
				});

				// Show completion message
				showSuccess('Onboarding completed successfully!');

				// Navigate to dashboard after a short delay
				setTimeout(() => {
					navigate('/brandfence/dashboard');
				}, 1500);
			} else {
				// Move to next section if not last
				const idx = sections.findIndex((s) => s.id === activeSection.id);
				if (idx < sections.length - 1) setActiveId(sections[idx + 1].id);
			}
		} catch (err) {
			console.error('Save section error:', err);
			showError(err.message || 'Failed to save section');
		} finally {
			setSaving(false);
		}
	}

	return (
		<main className='flex flex-col max-w-6xl gap-6 px-4 py-8 mx-auto'>
			<header className='flex flex-wrap items-center justify-between gap-4'>
				<div>
					<h1 className='text-2xl font-semibold'>Onboarding</h1>
				</div>
				<div className='flex items-center gap-3 text-sm font-medium text-slate-500'>
					<ProgressBar progressPct={progressPct} />
				</div>
			</header>

			<div className='flex flex-col gap-6 md:flex-row'>
				<Sidebar
					sections={sections}
					activeId={activeId}
					setActiveId={setActiveId}
					canNavigateTo={canNavigateTo}
					completed={completed}
				/>

				<SectionForm
					key={activeId}
					activeSection={activeSection}
					formRef={formRef}
					saveSection={saveSection}
					saving={saving}
					fieldErrors={fieldErrors} // ✅ Pass errors to form
				/>
			</div>
		</main>
	);
}
export default Onboarding;
