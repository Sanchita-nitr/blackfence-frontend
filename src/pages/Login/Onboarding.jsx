import { useMemo, useRef, useState, useEffect } from 'react';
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
	const [loading, setLoading] = useState(true);
	const [profileId, setProfileId] = useState(null);
	const [companyData, setCompanyData] = useState({ company: '', domain: '' });
	const [fieldErrors, setFieldErrors] = useState({});
	const [existingData, setExistingData] = useState({}); 
	const formRef = useRef(null);

	// Backend base URL
	const BACKEND = import.meta.env.VITE_REACT_URL ?? '';
	
	const activeSection = useMemo(() => {
		const section = sections.find((section) => section.id === activeId) ?? sections[0];
		
		// Add entries to section if existingData exists for this section
		if (existingData[activeId]) {
			const data = existingData[activeId];
			
			// Check if data is an array (multi-entry sections) or object (single-entry sections)
			if (Array.isArray(data)) {
				// Multi-entry sections (trademarks, brand-names, etc.)
				return {
					...section,
					entries: data.map((item, idx) => ({
						id: `loaded-entry-${idx}`,
						values: item,
					})),
				};
			} else {
				// Single-entry sections (official-contact-details)
				return {
					...section,
					entries: [
						{
							id: 'loaded-entry-0',
							values: data,
						},
					],
				};
			}
		}
		
		return section;
	}, [activeId, existingData]);
	
	const progressPct = Math.round((completed.length / sections.length) * 100);

	// Fetch existing profile data on mount
	useEffect(() => {
		const fetchProfileData = async () => {
			if (!user?.user_id) {
				setLoading(false);
				return;
			}

			try {
				const res = await fetch(`${BACKEND}profile/profile-details`, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ user_id: user.user_id }),
				});

				if (!res.ok) {
					if (res.status === 404) {
						// No existing profile, start fresh
						console.log('No existing profile found');
						setLoading(false);
						return;
					}
					throw new Error('Failed to fetch profile data');
				}

				const data = await res.json();
				console.log('Fetched profile data:', data);

				// Parse the data and set state
				if (data) {
					processExistingData(data);
				}
			} catch (err) {
				console.error('Error fetching profile:', err);
				// Don't show error to user, just start with empty form
			} finally {
				setLoading(false);
			}
		};

		fetchProfileData();
	}, [user?.user_id, BACKEND]);

	// Process the fetched data and populate state
	const processExistingData = (data) => {
		const processedData = {};
		const completedSections = [];

		// Set profile ID if exists
		if (data.profile_id) {
			const newProfileId = typeof data.profile_id === 'object' && data.profile_id.id
				? data.profile_id.id
				: data.profile_id;
			setProfileId(newProfileId);
		}

		// Set company data
		if (data.company_name || data.domain_name) {
			setCompanyData({
				company: data.company_name || '',
				domain: data.domain_name || '',
			});
		}

		// Official Contact Details (single entry)
		if (data.official_contact_details) {
			processedData['official-contact-details'] = {
				email: data.official_contact_details.email || '',
				number: data.official_contact_details.number || '',
				channels: data.official_contact_details.channels || '',
				company: data.company_name || '',
				domain: data.domain_name || '',
			};
			completedSections.push('official-contact-details');
		}

		// Trademarks (multi-entry)
		if (data.trademarks && data.trademarks.length > 0) {
			processedData['trademarks'] = data.trademarks.map((tm) => ({
				logos: tm.logo_id || '',
				names: tm.trademarked_name || '',
			}));
			completedSections.push('trademarks');
		}

		// Brand Names (multi-entry)
		if (data.brand_names && data.brand_names.length > 0) {
			processedData['brand-names'] = data.brand_names.map((bn) => ({
				brand: bn.brand_name || '',
				product: bn.product_name || '',
			}));
			completedSections.push('brand-names');
		}

		// Keywords (multi-entry)
		if (data.keywords && data.keywords.length > 0) {
			processedData['keywords'] = data.keywords.map((k) => ({
				keyword: k,
			}));
			completedSections.push('keywords');
		}

		// Domains (multi-entry)
		if (data.domains && data.domains.length > 0) {
			processedData['domains'] = data.domains.map((d) => ({
				domain: d.domain || '',
				sub: d.subdomain || '',
			}));
			completedSections.push('domains');
		}

		// Social Media (multi-entry)
		if (data.social_accounts && data.social_accounts.length > 0) {
			processedData['social-media'] = data.social_accounts.map((sa) => ({
				username: sa.username || '',
				url: sa.url || '',
				platform: sa.platform || '',
			}));
			completedSections.push('social-media');
		}

		// Emails (multi-entry)
		if (data.emails && data.emails.length > 0) {
			processedData['emails'] = data.emails.map((e) => ({
				email: e,
			}));
			completedSections.push('emails');
		}

		// Phone Numbers (multi-entry)
		if (data.phone_numbers && data.phone_numbers.length > 0) {
			processedData['phone-numbers'] = data.phone_numbers.map((p) => ({
				phone: p,
			}));
			completedSections.push('phone-numbers');
		}

		// Android Apps (multi-entry)
		if (data.android_apps && data.android_apps.length > 0) {
			processedData['android-apps'] = data.android_apps.map((app) => ({
				app: app.app_name || '',
				url: app.url || '',
				package: app.package_name || '',
				platform: app.platform || '',
				version: app.version || '',
			}));
			completedSections.push('android-apps');
		}

		// Vendors (multi-entry)
		if (data.vendors_and_affiliates && data.vendors_and_affiliates.length > 0) {
			processedData['vendors'] = data.vendors_and_affiliates.map((v) => ({
				vendor: v.vendor_name || '',
				affiliate: v.affiliate_or_subsidiary_name || '',
				partner: v.partner_name || '',
			}));
			completedSections.push('vendors');
		}

		console.log('Processed existing data:', processedData);
		console.log('Completed sections:', completedSections);

		setExistingData(processedData);
		setCompleted(completedSections);

		// Set active section to first incomplete one
		const firstIncomplete = sections.find((s) => !completedSections.includes(s.id));
		if (firstIncomplete) {
			setActiveId(firstIncomplete.id);
		}
	};

	const canNavigateTo = (sectionId) => {
		const firstIncompleteIndex = sections.findIndex(
			(s) => !completed.includes(s.id)
		);
		if (firstIncompleteIndex === -1) return true;
		const targetIndex = sections.findIndex((s) => s.id === sectionId);
		return targetIndex <= firstIncompleteIndex;
	};

	// Accept either a normal form submit event or validated form values
// Key changes to your saveSection function for proper updates:
// Complete fixed saveSection function with all POST cases

async function saveSection(e, formValues) {
  e && e.preventDefault && e.preventDefault();
  setFieldErrors({});

  let payload;

  // Process form values
  if (formValues && Array.isArray(formValues.entries)) {
    payload = formValues.entries;
  } else {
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
    // Determine if this is an update or create
    const isUpdate = !!profileId;
    const isLastSection = activeSection.id === 'vendors';
    
    console.log('🔍 Mode:', isUpdate ? 'UPDATE' : 'CREATE');
    console.log('🆔 Profile ID:', profileId);
    
    // Choose the correct endpoint and method
    const endpoint = isUpdate 
      ? `${BACKEND}profile/update` 
      : `${BACKEND}profile/`;
    const method = isUpdate ? 'PATCH' : 'POST';

    // Build payload based on update or create
    let profilePayload;

    if (isUpdate) {
      // ==================== PATCH (UPDATE) ====================
      profilePayload = {
        profile_id: profileId,
        company_name: companyData.company,
        domain_name: companyData.domain,
      };

      if (isLastSection) {
        profilePayload.onboarding_status = 'completed';
      }

      // Only include the current section's data in PATCH
      switch (activeSection.id) {
        case 'official-contact-details': {
          const firstEntry = Array.isArray(payload) ? payload[0] : payload;
          const company = firstEntry.values?.company || firstEntry.company || '';
          const domain = firstEntry.values?.domain || firstEntry.domain || '';
          
          setCompanyData({ company, domain });
          profilePayload.company_name = company;
          profilePayload.domain_name = domain;
          profilePayload.official_contact_details = {
            official_emails: [firstEntry.values?.email || firstEntry.email || ''],
            customer_care_numbers: [firstEntry.values?.number || firstEntry.number || ''],
            support_channels: [firstEntry.values?.channels || firstEntry.channels || ''],
          };
          break;
        }
        case 'trademarks': {
          const entries = Array.isArray(payload) ? payload : [payload];
          profilePayload.trademarks = entries.map((e) => {
            const logoId = e.values?.logos || e.logos || '';
            const trademarkedName = e.values?.names || e.names || '';
            if (!logoId || logoId.trim() === '') {
              throw new Error('Please upload a logo for all trademarks before saving');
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
            affiliate_or_subsidiary_name: e.values?.affiliate || e.affiliate || '',
            partner_name: e.values?.partner || e.partner || '',
          }));
          break;
        }
      }
    } else {
      // ==================== POST (CREATE) ====================
      profilePayload = {
        profile_id: null,
        user_id: user?.user_id || null,
        company_name: companyData.company || '',
        domain_name: companyData.domain || '',
      };

      if (isLastSection) {
        profilePayload.onboarding_status = 'completed';
      }

      // All POST cases
      switch (activeSection.id) {
        case 'official-contact-details': {
          const firstEntry = Array.isArray(payload) ? payload[0] : payload;
          const company = firstEntry.values?.company || firstEntry.company || '';
          const domain = firstEntry.values?.domain || firstEntry.domain || '';
          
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
            if (!logoId || logoId.trim() === '') {
              throw new Error('Please upload a logo for all trademarks before saving');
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
            affiliate_or_subsidiary_name: e.values?.affiliate || e.affiliate || '',
            partner_name: e.values?.partner || e.partner || '',
          }));
          break;
        }
      }
    }

    console.log(`✅ ${isUpdate ? 'UPDATING' : 'CREATING'} profile`);
    console.log('📤 Endpoint:', endpoint);
    console.log('📤 Method:', method);
    console.log('📦 Payload:', JSON.stringify(profilePayload, null, 2));

    // Make API call
    const res = await fetch(endpoint, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profilePayload),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      console.error('❌ API Error:', errorData);

      // Handle validation errors (422)
      if (res.status === 422 && errorData?.detail) {
        const details = errorData.detail;

        if (Array.isArray(details)) {
          const errors = {};
          details.forEach((err) => {
            const fieldName = err.loc[err.loc.length - 1];
            errors[fieldName] = err.msg;
          });
          setFieldErrors(errors);
          showError('Please fix the validation errors');
          return;
        } else if (typeof details === 'string') {
          showError(details);
          return;
        }
      }

      // Handle other errors
      let errorMessage = '';
      if (errorData?.detail) {
        errorMessage = typeof errorData.detail === 'string' 
          ? errorData.detail 
          : errorData.detail.message || JSON.stringify(errorData.detail);
      } else if (errorData?.message) {
        errorMessage = errorData.message;
      } else if (errorData?.error) {
        errorMessage = errorData.error;
      } else {
        errorMessage = `Request failed with status ${res.status}`;
      }

      showError(errorMessage);
      return;
    }

    const json = await res.json();
    console.log('✅ API Response:', json);
    
    // Update profile ID if returned (for new profiles)
    if (json?.profile_id && !isUpdate) {
      const newProfileId = typeof json.profile_id === 'object' && json.profile_id.id
        ? json.profile_id.id
        : json.profile_id;
      console.log('💾 Setting new profile ID:', newProfileId);
      setProfileId(newProfileId);
    }

    // Clear errors and mark completed
    setFieldErrors({});
    setCompleted((prev) =>
      prev.includes(activeSection.id) ? prev : [...prev, activeSection.id]
    );
    
    showSuccess(`${activeSection.label} ${isUpdate ? 'updated' : 'saved'}`);

    // Handle last section
    if (isLastSection) {
      const userData = JSON.parse(localStorage.getItem('userData') || '{}');
      userData.onboarding = true;
      localStorage.setItem('userData', JSON.stringify(userData));

      dispatch({
        type: 'auth/updateOnboarding',
        payload: { onboarding: true },
      });

      showSuccess('Onboarding completed successfully!');
      setTimeout(() => {
        navigate('/brandfence/dashboard');
      }, 1500);
    } else {
      // Move to next section
      const idx = sections.findIndex((s) => s.id === activeSection.id);
      if (idx < sections.length - 1) setActiveId(sections[idx + 1].id);
    }
  } catch (err) {
    console.error('💥 Save section error:', err);
    showError(err.message || 'Failed to save section');
  } finally {
    setSaving(false);
  }
}
	// Show loading state
	if (loading) {
		return (
			<main className='flex flex-col max-w-6xl gap-6 px-4 py-8 mx-auto'>
				<div className='flex items-center justify-center h-64'>
					<div className='text-lg text-slate-500'>Loading profile data...</div>
				</div>
			</main>
		);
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
					fieldErrors={fieldErrors}
				/>
			</div>
		</main>
	);
}

export default Onboarding;