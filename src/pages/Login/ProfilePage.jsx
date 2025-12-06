import Profile from '../../core/components/Profile';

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

function ProfilePage() {
	// You can pass saveSection and saving props from App.jsx if needed
	// For now, using empty function and false as defaults
	const saveSection = () => {};
	const saving = false;

	return (
		<main className='flex flex-col max-w-6xl gap-6 px-4 py-8 mx-auto'>
			<div className='w-full'>
				<Profile
					sections={sections}
					saveSection={saveSection}
					saving={saving}
				/>
			</div>
		</main>
	);
}

export default ProfilePage;