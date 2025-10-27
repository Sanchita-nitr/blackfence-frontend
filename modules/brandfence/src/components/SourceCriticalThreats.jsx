import React from 'react';
import { Facebook, Twitter, Globe, Link, Send } from 'lucide-react';

const threats = [
  { id: 1, source: 'facebook', title: 'StarkSupport_Team', date: '17-08-2024', type: 'Fake Application', severity: 'Critical', status: 'Active' },
  { id: 2, source: 'twitter', title: 'Stark Premium APK', date: '17-08-2024', type: 'Social Media Impersonation', severity: 'Medium', status: 'Takedown Requested' },
  { id: 3, source: 'globe', title: 'Happy-Hogan_Stark_Security', date: '17-08-2024', type: 'Malicious URL', severity: 'High', status: 'Successful Takedown' },
  { id: 4, source: 'globe', title: 'Stark_Payments_Mod.apk', date: '17-08-2024', type: 'Phishing Domain', severity: 'Medium', status: 'Active' },
  { id: 5, source: 'globe', title: 'Stark Industries Profit', date: '17-08-2024', type: 'Fake Application', severity: 'Critical', status: 'Takedown Requested' },
  { id: 6, source: 'facebook', title: 'stark-industries-update.com', date: '17-08-2024', type: 'Malicious URL', severity: 'Medium', status: 'Active' },
  { id: 7, source: 'link', title: 'Stark-Support.help', date: '17-08-2024', type: 'Fake Application', severity: 'Low', status: 'Successful Takedown' },
  { id: 8, source: 'telegram', title: '@Stark_JobAlerts', date: '17-08-2024', type: 'Malicious URL', severity: 'Critical', status: 'Successful Takedown' },
  { id: 9, source: 'facebook', title: 'Stark Premium APK', date: '17-08-2024', type: 'Fake Application', severity: 'Low', status: 'Successful Takedown' },
];

const getSourceIcon = (source) => {
  const iconProps = { size: 18 };
  const iconStyle = { color: 'white' };
  
  switch(source) {
    case 'facebook':
      return <div style={{ backgroundColor: '#1877f2', borderRadius: '4px', padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Facebook {...iconProps} style={iconStyle} /></div>;
    case 'twitter':
      return <div style={{ backgroundColor: '#1da1f2', borderRadius: '4px', padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Twitter {...iconProps} style={iconStyle} /></div>;
    case 'globe':
      return <div style={{ backgroundColor: '#10b981', borderRadius: '4px', padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Globe {...iconProps} style={iconStyle} /></div>;
    case 'link':
      return <div style={{ backgroundColor: '#6366f1', borderRadius: '4px', padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Link {...iconProps} style={iconStyle} /></div>;
    case 'telegram':
      return <div style={{ backgroundColor: '#0088cc', borderRadius: '4px', padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Send {...iconProps} style={iconStyle} /></div>;
    default:
      return <div style={{ backgroundColor: '#6b7280', borderRadius: '4px', padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Globe {...iconProps} style={iconStyle} /></div>;
  }
};

const getSeverityBadge = (severity) => {
  const styles = {
    Critical: { backgroundColor: '#fce7f3', color: '#be185d', border: '1px solid #fbcfe8' },
    High: { backgroundColor: '#fef3c7', color: '#92400e', border: '1px solid #fde68a' },
    Medium: { backgroundColor: '#fef3c7', color: '#92400e', border: '1px solid #fde68a' },
    Low: { backgroundColor: '#dcfce7', color: '#166534', border: '1px solid #bbf7d0' }
  };
  
  return (
    <span style={{ 
      ...styles[severity],
      padding: '4px 12px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: '500',
      display: 'inline-block'
    }}>
      {severity}
    </span>
  );
};

const getStatusColor = (status) => {
  if (status === 'Active') return '#374151';
  if (status === 'Takedown Requested') return '#374151';
  if (status === 'Successful Takedown') return '#166534';
  return '#374151';
};

const RecentThreatsTable = () => {
  return (
    <div style={{ backgroundColor: '#f9fafb', padding: '24px', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#1f2937' }}>Recent Threats</h2>
          <span style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#3b82f6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold' }}>i</span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 500, color: '#6b7280', fontSize: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    Source 
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ opacity: 0.5 }}>
                      <path d="M6 3L6 9M3 6L9 6" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  </div>
                </th>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 500, color: '#6b7280', fontSize: '12px' }}>Title</th>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 500, color: '#6b7280', fontSize: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    Date Added
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ opacity: 0.5 }}>
                      <path d="M6 3L6 9M3 6L9 6" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  </div>
                </th>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 500, color: '#6b7280', fontSize: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    Type
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ opacity: 0.5 }}>
                      <path d="M6 3L6 9M3 6L9 6" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  </div>
                </th>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 500, color: '#6b7280', fontSize: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    Severity
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ opacity: 0.5 }}>
                      <path d="M6 3L6 9M3 6L9 6" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  </div>
                </th>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 500, color: '#6b7280', fontSize: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    Takedown Status
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ opacity: 0.5 }}>
                      <path d="M6 3L6 9M3 6L9 6" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {threats.map((threat, index) => (
                <tr key={threat.id} style={{ borderBottom: index !== threats.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
                  <td style={{ padding: '12px 16px' }}>
                    {getSourceIcon(threat.source)}
                  </td>
                  <td style={{ padding: '12px 16px', color: '#1f2937', fontWeight: 500 }}>{threat.title}</td>
                  <td style={{ padding: '12px 16px', color: '#6b7280' }}>{threat.date}</td>
                  <td style={{ padding: '12px 16px', color: '#1f2937' }}>{threat.type}</td>
                  <td style={{ padding: '12px 16px' }}>{getSeverityBadge(threat.severity)}</td>
                  <td style={{ padding: '12px 16px', color: getStatusColor(threat.status), fontWeight: 500 }}>{threat.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RecentThreatsTable;