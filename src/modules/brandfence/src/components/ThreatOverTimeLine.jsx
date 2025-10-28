import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer, Area, AreaChart } from 'recharts';

const trendData = [
  { month: 'JAN', total: 50000, critical: 30000, high: 500000, medium: 100000, low: 25000 },
  { month: 'FEB', total: 100000, critical: 60000, high: 400000, medium: 80000, low: 50000 },
  { month: 'MAR', total: 200000, critical: 120000, high: 250000, medium: 150000, low: 80000 },
  { month: 'APR', total: 180000, critical: 800000, high: 100000, medium: 100000, low: 70000 },
  { month: 'MAY', total: 120000, critical: 500000, high: 80000, medium: 80000, low: 50000 },
  { month: 'JUN', total: 80000, critical: 300000, high: 100000, medium: 60000, low: 40000 },
  { month: 'JUL', total: 100000, critical: 400000, high: 80000, medium: 80000, low: 50000 },
  { month: 'AUG', total: 180000, critical: 600000, high: 120000, medium: 120000, low: 80000 },
  { month: 'SEP', total: 250000, critical: 800000, high: 200000, medium: 150000, low: 100000 },
  { month: 'OCT', total: 200000, critical: 500000, high: 150000, medium: 120000, low: 80000 },
  { month: 'NOV', total: 120000, critical: 350000, high: 100000, medium: 80000, low: 60000 },
  { month: 'DEC', total: 80000, critical: 200000, high: 80000, medium: 50000, low: 40000 }
];

const successRateData = [
  { time: '10:00', rate: 520 },
  { time: '11:00', rate: 545 },
  { time: '12:00', rate: 574 },
  { time: '13:00', rate: 590 },
  { time: '14:00', rate: 610 },
  { time: '15:00', rate: 580 },
  { time: '16:00', rate: 550 },
  { time: '17:00', rate: 530 },
  { time: '18:00', rate: 520 }
];

const ThreatDashboard = () => {
  const [activeTab, setActiveTab] = useState('summary');
  const [timeFilter, setTimeFilter] = useState('Last Week');

  return (
    <div style={{ backgroundColor: '#f5f7fa', padding: '24px', minHeight: '100vh', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', maxWidth: '1400px' }}>
        
        {/* Left Panel - Trend Over Time */}
        <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '24px', }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: '#1f2937' }}>Trend Over Time</h2>
              <span style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#3b82f6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold' }}>i</span>
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <select 
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                style={{ padding: '6px 32px 6px 12px', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '13px', backgroundColor: 'white', cursor: 'pointer' }}
              >
                <option>Last Week</option>
                <option>Last Month</option>
                <option>Last Year</option>
              </select>
            </div>
          </div>
          
          <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '16px' }}>October 6-10</div>
          
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={trendData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="month" 
                tick={{ fontSize: 12, fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <YAxis 
                tick={{ fontSize: 12, fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
                tickFormatter={(value) => {
                  if (value >= 1000000) return `${value / 1000000}M`;
                  if (value >= 1000) return `${value / 1000}k`;
                  return value;
                }}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '6px', fontSize: '12px' }}
              />
              <Legend 
                wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }}
                iconType="circle"
              />
              <Line 
                type="monotone" 
                dataKey="total" 
                stroke="#3b82f6" 
                strokeWidth={2.5}
                strokeDasharray="5 5"
                name="Total"
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="critical" 
                stroke="#ef4444" 
                strokeWidth={2.5}
                strokeDasharray="5 5"
                name="Critical"
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="high" 
                stroke="#f59e0b" 
                strokeWidth={2.5}
                strokeDasharray="5 5"
                name="High"
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="medium" 
                stroke="#84cc16" 
                strokeWidth={2.5}
                strokeDasharray="5 5"
                name="Medium"
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="low" 
                stroke="#22c55e" 
                strokeWidth={2.5}
                strokeDasharray="5 5"
                name="Low"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Right Panel - Action Center */}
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
    </div>
  );
};

export default ThreatDashboard;