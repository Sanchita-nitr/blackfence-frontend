import React, { useState, useEffect } from 'react';
import SectionForm from '../components/SectionForm';
import { profileAPI } from './api';

export default function Profile({ sections: initialSections }) {
  const [sections, setSections] = useState(initialSections || []);
  const [expanded, setExpanded] = useState('official-contact-details');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [profileId, setProfileId] = useState(null);

  // Fetch profile data on component mount
  useEffect(() => {
    let isMounted = true;
    
    const loadData = async () => {
      if (isMounted) {
        await fetchProfileData();
      }
    };
    
    loadData();
    
    return () => {
      isMounted = false;
    };
  }, []);

  const fetchProfileData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await profileAPI.getProfileDetails({
        profile_id: localStorage.getItem('user_id') || '',
      });
      
      console.log('Full API Response:', response);
      
      // Extract profile data from response
      let profileData = null;
      
      // Handle different response structures
      if (response.data && Array.isArray(response.data)) {
        const userId = localStorage.getItem('user_id');
        
        // Strategy 1: Find by user_id
        profileData = response.data.find(p => p.user_id === userId);
        
        // Strategy 2: Find the one with profile_id or onboarding_status completed
        if (!profileData) {
          profileData = response.data.find(p => 
            p.profile_id || p.onboarding_status === 'completed'
          );
        }
        
        // Strategy 3: Use the last profile (most recent)
        if (!profileData && response.data.length > 0) {
          profileData = response.data[response.data.length - 1];
        }
      } else if (response.profile_id || response._id) {
        profileData = response;
      }
      
      console.log('Selected profile:', profileData);
      
      if (!profileData) {
        console.warn('No profile data found in response');
        return;
      }
      
      // Set profile ID
      const id = profileData.profile_id || profileData._id;
      if (id) {
        setProfileId(id);
        localStorage.setItem('profile_id', id);
      }
      
      // Transform and populate form
      transformBackendDataToSections(profileData);
      
    } catch (err) {
      console.error('Error fetching profile data:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const transformBackendDataToSections = (data) => {
    console.log('Transforming backend data:', data);
    
    setSections((prevSections) =>
      prevSections.map((section) => {
        let entries = [];
        
        switch (section.id) {
          case 'official-contact-details':
            if (data.official_contact_details && Object.keys(data.official_contact_details).length > 0) {
              const details = data.official_contact_details;
              const maxLength = Math.max(
                details.official_emails?.length || 0,
                details.customer_care_numbers?.length || 0,
                details.support_channels?.length || 0
              );
              
              for (let i = 0; i < maxLength; i++) {
                entries.push({
                  id: `entry-${i}`,
                  values: {
                    email: details.official_emails?.[i] || '',
                    number: details.customer_care_numbers?.[i] || '',
                    channels: details.support_channels?.[i] || '',
                  },
                });
              }
            }
            break;
            
          case 'trademarks':
            entries = (data.trademarks || []).map((item, i) => ({
              id: `entry-${i}`,
              values: {
                logos: item.logo || '',
                names: item.trademarked_name || '',
              },
            }));
            break;
            
          case 'brand-names':
            entries = (data.brand_names || []).map((item, i) => ({
              id: `entry-${i}`,
              values: {
                brand: item.brand_name || '',
                product: item.product_name || '',
              },
            }));
            break;
            
          case 'keywords':
            entries = (data.keywords || []).map((keyword, i) => ({
              id: `entry-${i}`,
              values: { keyword },
            }));
            break;
            
          case 'domains':
            entries = (data.domains || []).map((item, i) => ({
              id: `entry-${i}`,
              values: {
                domain: item.domain || '',
                sub: item.subdomain || '',
              },
            }));
            break;
            
          case 'social-media':
            entries = (data.social_accounts || []).map((item, i) => ({
              id: `entry-${i}`,
              values: {
                username: item.username || '',
                url: item.url || '',
                platform: item.platform || '',
              },
            }));
            break;
            
          case 'emails':
            entries = (data.emails || []).map((email, i) => ({
              id: `entry-${i}`,
              values: { email },
            }));
            break;
            
          case 'phone-numbers':
            entries = (data.phone_numbers || []).map((phone, i) => ({
              id: `entry-${i}`,
              values: { phone },
            }));
            break;
            
          case 'android-apps':
            entries = (data.android_apps || []).map((item, i) => ({
              id: `entry-${i}`,
              values: {
                app: item.app_name || '',
                url: item.url || '',
                package: item.package_name || '',
                platform: item.platform || '',
                version: item.version || '',
              },
            }));
            break;
            
          case 'vendors':
            entries = (data.vendors_and_affiliates || []).map((item, i) => ({
              id: `entry-${i}`,
              values: {
                vendor: item.vendor_name || '',
                affiliate: item.affiliate_or_subsidiary_name || '',
                partner: item.partner_name || '',
              },
            }));
            break;
        }
        
        console.log(`Section ${section.id} entries:`, entries);
        return entries.length > 0 ? { ...section, entries } : section;
      })
    );
  };

  const transformSectionToAPIFormat = (sectionId, sectionData) => {
    const entries = sectionData.entries || [];
    const payload = { profile_id: profileId };

    switch (sectionId) {
      case 'official-contact-details':
        payload.official_contact_details = {
          official_emails: entries.map((e) => e.values.email).filter(Boolean),
          customer_care_numbers: entries
            .map((e) => e.values.number)
            .filter(Boolean),
          support_channels: entries
            .map((e) => e.values.channels)
            .filter(Boolean),
        };
        break;

      case 'trademarks':
        payload.trademarks = entries.map((e) => ({
          logo: e.values.logos || '',
          trademarked_name: e.values.names || '',
        }));
        break;

      case 'brand-names':
        payload.brand_names = entries.map((e) => ({
          brand_name: e.values.brand || '',
          product_name: e.values.product || '',
        }));
        break;

      case 'keywords':
        payload.keywords = entries.map((e) => e.values.keyword).filter(Boolean);
        break;

      case 'domains':
        payload.domains = entries.map((e) => ({
          domain: e.values.domain || '',
          subdomain: e.values.sub || '',
        }));
        break;

      case 'social-media':
        payload.social_accounts = entries.map((e) => ({
          username: e.values.username || '',
          url: e.values.url || '',
          platform: e.values.platform || '',
        }));
        break;

      case 'emails':
        payload.emails = entries.map((e) => e.values.email).filter(Boolean);
        break;

      case 'phone-numbers':
        payload.phone_numbers = entries
          .map((e) => e.values.phone)
          .filter(Boolean);
        break;

      case 'android-apps':
        payload.android_apps = entries.map((e) => ({
          app_name: e.values.app || '',
          url: e.values.url || '',
          package_name: e.values.package || '',
          platform: e.values.platform || '',
          version: e.values.version || '',
        }));
        break;

      case 'vendors':
        payload.vendors_and_affiliates = entries.map((e) => ({
          vendor_name: e.values.vendor || '',
          affiliate_or_subsidiary_name: e.values.affiliate || '',
          partner_name: e.values.partner || '',
        }));
        break;
    }

    return payload;
  };

  const saveSection = async (sectionId, sectionData) => {
    try {
      setSaving(true);
      setError(null);

      // Check if profileId exists, if not create profile first
      let currentProfileId = profileId;
      if (!currentProfileId) {
        const newProfile = await profileAPI.handleProfile({
          company_name: '',
          domain_name: '',
        });
        currentProfileId = newProfile.profile_id || newProfile.id;
        setProfileId(currentProfileId);
        localStorage.setItem('profile_id', currentProfileId);
      }

      // Transform section data to API format
      const payload = transformSectionToAPIFormat(sectionId, sectionData);
      payload.profile_id = currentProfileId;

      // Update profile with section data
      const response = await profileAPI.updateProfile(payload);

      // Update local state with saved data
      setSections((prevSections) =>
        prevSections.map((section) =>
          section.id === sectionId ? { ...section, ...sectionData } : section
        )
      );

      return { success: true, data: response };
    } catch (err) {
      console.error('Error saving section:', err);
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAll = async () => {
    try {
      setSaving(true);
      setError(null);

      // Check if profileId exists
      let currentProfileId = profileId;
      if (!currentProfileId) {
        const newProfile = await profileAPI.handleProfile({
          company_name: '',
          domain_name: '',
        });
        currentProfileId = newProfile.profile_id || newProfile.id;
        setProfileId(currentProfileId);
        localStorage.setItem('profile_id', currentProfileId);
      }

      // Build complete payload with all sections
      const payload = { profile_id: currentProfileId };

      sections.forEach((section) => {
        const sectionPayload = transformSectionToAPIFormat(section.id, section);
        Object.assign(payload, sectionPayload);
      });

      // Remove duplicate profile_id
      delete payload.profile_id;
      payload.profile_id = currentProfileId;

      // Save all sections at once
      await profileAPI.updateProfile(payload);

      alert('Profile updated successfully!');
    } catch (err) {
      console.error('Error saving profile:', err);
      setError(err.message);
      alert('Failed to save profile: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    fetchProfileData();
  };

  if (loading && !sections.length) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Profile</h1>
        <div className="flex gap-3">
          <button
            onClick={handleCancel}
            className="px-4 py-2 border rounded-lg hover:bg-gray-50"
            disabled={saving}
          >
            Cancel
          </button>
          <button
            onClick={handleSaveAll}
            disabled={saving}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save and Update'}
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      <div className="space-y-4">
        {sections.map((section) => (
          <div
            key={section.id}
            className="border rounded-lg overflow-hidden bg-white shadow-sm"
          >
            <button
              className="w-full px-6 py-4 text-left hover:bg-gray-50 transition-colors"
              onClick={() =>
                setExpanded((s) => (s === section.id ? null : section.id))
              }
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold">{section.label}</h2>
                  <p className="text-sm text-gray-600 mt-1">
                    {section.description}
                  </p>
                </div>
                <svg
                  className={`w-5 h-5 transition-transform ${
                    expanded === section.id ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </button>

            {expanded === section.id && (
              <div className="px-6 py-4 border-t">
                <SectionForm
                  activeSection={section}
                  saveSection={saveSection}
                  saving={saving}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}