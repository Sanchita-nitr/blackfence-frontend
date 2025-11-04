import React, { useState, useEffect } from 'react';
import { Facebook, Twitter, Globe, Link, Send, AlertCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Import config from existing file
const VITE_REACT_URL = "https://blackfence.test.saptanglabs.com/api/";

const getSourceIcon = (source) => {
  const iconProps = { size: 18 };
  
  const sourceLower = source?.toLowerCase() || '';
  
  switch (sourceLower) {
    case 'facebook':
    case 'fb':
      return <Facebook {...iconProps} style={{ color: '#1877f2' }} />;
    case 'twitter':
    case 'x':
      return <Twitter {...iconProps} style={{ color: '#1da1f2' }} />;
    case 'web':
    case 'website':
    case 'globe':
      return <Globe {...iconProps} style={{ color: '#10b981' }} />;
    case 'link':
    case 'url':
      return <Link {...iconProps} style={{ color: '#6366f1' }} />;
    case 'telegram':
      return <Send {...iconProps} style={{ color: '#0088cc' }} />;
    default:
      return <Globe {...iconProps} style={{ color: '#6b7280' }} />;
  }
};

const successRateData = [
  { time: '10:00', rate: 620 },
  { time: '11:00', rate: 640 },
  { time: '12:00', rate: 680 },
  { time: '13:00', rate: 670 },
  { time: '14:00', rate: 720 },
  { time: '15:00', rate: 760 },
  { time: '16:00', rate: 710 },
  { time: '17:00', rate: 680 },
  { time: '18:00', rate: 720 }
];

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('summary');
  const [threats, setThreats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRecentThreats = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${VITE_REACT_URL}brandfence/v1/dashboard/get-recent-threads`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success && result.data) {
        setThreats(result.data);
      } else {
        throw new Error(result.message || 'Failed to fetch threats');
      }
      
    } catch (err) {
      console.error('Error fetching threats:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecentThreats();
  }, []);

  return (
    <div style={{ backgroundColor: '#f9fafb', padding: '0', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',}}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', margin: '0 auto' }}>
        
        {/* Recent Threats Table */}
        <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#1f2937' }}>Recent Threats</h2>
            <span style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#3b82f6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold' }}>i</span>
          </div>

          {error && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px', backgroundColor: '#fee2e2', borderRadius: '6px', marginBottom: '16px' }}>
              <AlertCircle size={18} color="#dc2626" />
              <span style={{ fontSize: '13px', color: '#dc2626' }}>Error loading threats: {error}</span>
            </div>
          )}

          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '40px' }}>
              <div style={{ width: '40px', height: '40px', border: '4px solid #e5e7eb', borderTop: '4px solid #3b82f6', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
            </div>
          ) : (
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
                  </tr>
                </thead>
                <tbody>
                  {threats.length === 0 ? (
                    <tr>
                      <td colSpan="4" style={{ padding: '24px', textAlign: 'center', color: '#6b7280' }}>
                        No threats found
                      </td>
                    </tr>
                  ) : (
                    threats.map((threat, index) => (
                      <tr key={index} style={{ borderBottom: index !== threats.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
                        <td style={{ padding: '12px 16px' }}>
                          {getSourceIcon(threat.source)}
                        </td>
                        <td style={{ padding: '12px 16px', color: '#1f2937', fontWeight: 500 }}>
                          {threat.title}
                        </td>
                        <td style={{ padding: '12px 16px', color: '#6b7280' }}>
                          {threat.dateAdded}
                        </td>
                        <td style={{ padding: '12px 16px', color: '#1f2937' }}>
                          {threat.type}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Action Center Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Action Center Card */}
          <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#1f2937' }}>Action Center</h3>
              <span style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#3b82f6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold' }}>i</span>
            </div>

            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <button 
                onClick={() => setActiveTab('summary')}
                style={{ 
                  padding: '8px 16px', 
                  borderRadius: '6px', 
                  border: 'none',
                  backgroundColor: activeTab === 'summary' ? '#3b82f6' : 'transparent',
                  color: activeTab === 'summary' ? 'white' : '#6b7280',
                  fontSize: '13px',
                  fontWeight: 500,
                  cursor: 'pointer'
                }}
              >
                Summary
              </button>
              <button 
                onClick={() => setActiveTab('takedown')}
                style={{ 
                  padding: '8px 16px', 
                  borderRadius: '6px', 
                  border: 'none',
                  backgroundColor: activeTab === 'takedown' ? '#3b82f6' : 'transparent',
                  color: activeTab === 'takedown' ? 'white' : '#6b7280',
                  fontSize: '13px',
                  fontWeight: 500,
                  cursor: 'pointer'
                }}
              >
                Takedown Request
              </button>
            </div>

            <select 
              style={{ 
                padding: '6px 32px 6px 12px', 
                borderRadius: '6px', 
                border: '1px solid #d1d5db', 
                fontSize: '13px', 
                backgroundColor: 'white', 
                cursor: 'pointer',
                marginBottom: '16px',
                width: 'auto'
              }}
            >
              <option>Last Week</option>
              <option>Last Month</option>
            </select>

            <div style={{ backgroundColor: '#1f2937', borderRadius: '8px', padding: '16px', color: 'white' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '4px' }}>245</div>
                  <div style={{ fontSize: '13px', color: '#9ca3af' }}>Takedowns Requested</div>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }}></span>
                    <span style={{ fontSize: '13px' }}>Successful</span>
                    <span style={{ fontSize: '16px', fontWeight: 600, marginLeft: '8px' }}>85</span>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#f59e0b' }}></span>
                    <span style={{ fontSize: '13px' }}>In Progress</span>
                    <span style={{ fontSize: '16px', fontWeight: 600, marginLeft: '8px' }}>5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Takedown Success Rate Card */}
          <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: 600, color: '#1f2937' }}>Takedown Success Rate</h3>
            
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={successRateData}>
                <defs>
                  <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="time" 
                  tick={{ fontSize: 11, fill: '#6b7280' }}
                  axisLine={{ stroke: '#e5e7eb' }}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '6px', fontSize: '12px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="rate" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorRate)"
                />
              </AreaChart>
            </ResponsiveContainer>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#3b82f6' }}></div>
              <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>574</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;