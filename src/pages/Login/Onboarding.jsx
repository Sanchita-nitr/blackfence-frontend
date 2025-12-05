import { useMemo, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import Sidebar from '../../core/components/Sidebar';
import SectionForm from '../../core/components/SectionForm';
import ProgressBar from '../../core/components/ProgressBar';
import { useSelector } from 'react-redux';

// Safe toast wrappers: fall back to alert() if react-toastify is unavailable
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
	console.log(message);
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
			},{
				key: 'domain',
				label: 'Domain Name',
				placeholder: 'Enter your channels',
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
	const [activeId, setActiveId] = useState(sections[0].id);
	const [completed, setCompleted] = useState([]);
	const [saving, setSaving] = useState(false);
	const [profileId, setProfileId] = useState(null);
	const formRef = useRef(null);

	// backend base URL (override with Vite env var if needed)
	const BACKEND = import.meta.env.VITE_REACT_URL || 'http://localhost:4000';

	const activeSection = useMemo(
		() => sections.find((section) => section.id === activeId) ?? sections[0],
		[activeId]
	);
	const progressPct = Math.round((completed.length / sections.length) * 100);

	const canNavigateTo = (sectionId) => {
		// find the first section that hasn't been completed
		const firstIncompleteIndex = sections.findIndex(
			(s) => !completed.includes(s.id)
		);
		// if all completed, allow all
		if (firstIncompleteIndex === -1) return true;
		const targetIndex = sections.findIndex((s) => s.id === sectionId);
		// allow navigation only to completed sections and the next incomplete one
		return targetIndex <= firstIncompleteIndex;
	};

	// Accept either a normal form submit event or validated form values
async function saveSection(e, formValues) {
  e && e.preventDefault && e.preventDefault();

  const errors = [];
  const validateField = (field, val, prefix = '') => {
    if (field.action === 'upload') {
      if (!val) return `${prefix}${field.label} is required`;
      if (typeof val === 'object' && 'length' in val && val.length === 0)
        return `${prefix}${field.label} is required`;
      if (val instanceof File || (val instanceof FileList && val.length)) return null;
      const s = (val ?? '').toString().trim();
      if (!s) return `${prefix}${field.label} is required`;
      return null;
    }

    const trimmed = (val ?? '').toString().trim();
    if (!trimmed) return `${prefix}${field.label} is required`;
    if (field.type === 'url') {
      try { new URL(trimmed); } catch { return `${prefix}${field.label} must be a valid URL`; }
    }
    if (field.type === 'tel' || /phone|number/.test(field.key)) {
      if (trimmed.replace(/\D/g, '').length < 6)
        return `${prefix}${field.label} must be a valid phone number`;
    }
    if (/email/.test(field.key)) {
      if (!/^\S+@\S+\.\S+$/.test(trimmed)) return `${prefix}${field.label} must be a valid email`;
    }
    return null;
  };

  let payload;

  // process form values
  if (formValues && Array.isArray(formValues.entries)) {
    payload = formValues.entries;
    payload.forEach((entry, idx) => {
      for (const field of activeSection.fields) {
        if (field.variant === 'badge') continue;
        const err = validateField(field, entry.values[field.key], `Entry ${idx + 1}: `);
        if (err) errors.push(err);
      }
    });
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
      payload = Object.entries(entriesMap).map(([id, values]) => ({ id, values }));
      payload.forEach((entry, idx) => {
        for (const field of activeSection.fields) {
          if (field.variant === 'badge') continue;
          const err = validateField(field, entry.values[field.key], `Entry ${idx + 1}: `);
          if (err) errors.push(err);
        }
      });
    } else {
      payload = {};
      for (const field of activeSection.fields) {
        payload[field.key] = data.get(field.key) ?? '';
      }
      for (const field of activeSection.fields) {
        if (field.variant === 'badge') continue;
        const err = validateField(field, payload[field.key]);
        if (err) errors.push(err);
      }
    }
  }

  if (errors.length) {
    showError(errors.join('. '));
    console.log('error', errors);
    return;
  }

  setSaving(true);

  try {
    // Build backend payload
    const profilePayload = {
      profile_id: profileId || null,
      user_id: user?.user_id || null,
      company_name: payload.company || '',
      domain_name: payload.domain || '',
    };

    // Section-specific fields
    switch (activeSection.id) {
      case 'official-contact-details': {
  // If payload is array (from FormData namespaced), take first entry
  const firstEntry = Array.isArray(payload) ? payload[0] : payload;

  profilePayload.official_contact_details = {
    email: firstEntry.values?.email || firstEntry.email || '',
    number: firstEntry.values?.number || firstEntry.number || '',
    channels: firstEntry.values?.channels || firstEntry.channels || '',
  };
  break;
}
      case 'trademarks': {
        const entries = Array.isArray(payload) ? payload : [payload];
        profilePayload.trademarks = entries.map((e) => ({
          trademarked_name: e.values?.names || e.values?.name || '',
          logo: e.values?.logos || '',
        }));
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
        profilePayload.keywords = entries.map((e) => e.values?.keyword || e.keyword || '');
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
        profilePayload.emails = entries.map((e) => e.values?.email || e.email || '');
        break;
      }
      case 'phone-numbers': {
        const entries = Array.isArray(payload) ? payload : [payload];
        profilePayload.phone_numbers = entries.map((e) => e.values?.phone || e.phone || '');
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
      default:
        profilePayload[activeSection.id] = payload;
    }

    // Send to backend
    const res = await fetch(`${BACKEND}profile`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profilePayload),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`Backend error: ${res.status} ${text}`);
    }

    const json = await res.json();
    if (json && json.profile_id) setProfileId(json.profile_id);

    // Upload logos if trademarks section
    if (activeSection.id === 'trademarks' && Array.isArray(payload)) {
      const uploads = [];
      payload.forEach((entry, idx) => {
        const val = entry.values || entry;
        const file = val.logos;
        if (file && (file instanceof File || (file instanceof FileList && file.length))) {
          const f = file instanceof FileList ? file[0] : file;
          const fd = new FormData();
          fd.append('trademark_index', idx);
          fd.append('logo', f);
          uploads.push(
            fetch(`${BACKEND}/blackfence-api/profile/logo/${json.profile_id}`, {
              method: 'PUT',
              body: fd,
            })
          );
        }
      });
      if (uploads.length) await Promise.all(uploads);
    }
  } catch (err) {
    console.error(err);
    showError(err.message || 'Failed to save section');
  } finally {
    setSaving(false);
    setCompleted((prev) =>
      prev.includes(activeSection.id) ? prev : [...prev, activeSection.id]
    );
    showSuccess(`${activeSection.label} saved`);
    const idx = sections.findIndex((s) => s.id === activeSection.id);
    if (idx < sections.length - 1) setActiveId(sections[idx + 1].id);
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
				/>
			</div>
		</main>
	);
}

export default Onboarding;