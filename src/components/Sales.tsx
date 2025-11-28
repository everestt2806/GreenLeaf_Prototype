import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter, Cell, ZAxis } from 'recharts';
import { Users, TrendingUp, Award, Eye } from 'lucide-react';
import { CustomerSegmentDialog } from './CustomerSegmentDialog';

export function Sales() {
  const [showSegmentData, setShowSegmentData] = useState(false);

  // Monthly sales data
  const monthlySales = [
    { month: 'Jan', online: 85000, inStore: 145000 },
    { month: 'Feb', online: 92000, inStore: 138000 },
    { month: 'Mar', online: 98000, inStore: 152000 },
    { month: 'Apr', online: 105000, inStore: 148000 },
    { month: 'May', online: 115000, inStore: 155000 },
    { month: 'Jun', online: 128000, inStore: 162000 },
    { month: 'Jul', online: 135000, inStore: 158000 },
    { month: 'Aug', online: 142000, inStore: 165000 },
  ];

  // Customer segmentation data
  const segmentData = [
    { segment: 'VIPs', frequency: 15, ltv: 2500, customers: 450, color: '#a7ff83' },
    { segment: 'VIPs', frequency: 18, ltv: 3200, customers: 320, color: '#a7ff83' },
    { segment: 'VIPs', frequency: 20, ltv: 3800, customers: 280, color: '#a7ff83' },
    
    { segment: 'At-Risk', frequency: 8, ltv: 1800, customers: 380, color: '#ff6347' },
    { segment: 'At-Risk', frequency: 6, ltv: 2100, customers: 420, color: '#ff6347' },
    { segment: 'At-Risk', frequency: 5, ltv: 1500, customers: 350, color: '#ff6347' },
    
    { segment: 'New Customers', frequency: 2, ltv: 450, customers: 850, color: '#4a9eff' },
    { segment: 'New Customers', frequency: 3, ltv: 680, customers: 920, color: '#4a9eff' },
    { segment: 'New Customers', frequency: 4, ltv: 820, customers: 780, color: '#4a9eff' },
    
    { segment: 'Low-Value', frequency: 4, ltv: 350, customers: 520, color: '#9ca3af' },
    { segment: 'Low-Value', frequency: 5, ltv: 480, customers: 480, color: '#9ca3af' },
    { segment: 'Low-Value', frequency: 3, ltv: 280, customers: 610, color: '#9ca3af' },
  ];

  const crmStats = [
    { label: 'Total Loyalty Members', value: '5,000', icon: Users, color: '#a7ff83' },
    { label: 'Loyalty Conversion Rate', value: '65%', icon: TrendingUp, color: '#a7ff83' },
    { label: 'VIP Customers', value: '1,050', icon: Award, color: '#ffd700' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-[#a7ff83] mb-2">Sales & CRM Analysis</h1>
        <p className="text-white/60">Phân tích Doanh số và Phân đoạn Khách hàng</p>
      </div>

      {/* CRM Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {crmStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="p-6 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 shadow-[8px_8px_16px_rgba(0,0,0,0.3),-8px_-8px_16px_rgba(255,255,255,0.02)]"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 rounded-xl bg-white/5">
                  <Icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
                <p className="text-sm text-white/60">{stat.label}</p>
              </div>
              <p className="text-2xl text-white">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Monthly Sales Line Chart */}
      <div className="p-6 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10">
        <h2 className="text-lg text-white mb-6">Doanh số Hàng Tháng theo Kênh (Online vs. In-Store)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlySales}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="month" 
              stroke="rgba(255,255,255,0.6)"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="rgba(255,255,255,0.6)"
              style={{ fontSize: '12px' }}
              tickFormatter={(value) => `$${value / 1000}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#16213e',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: 'white',
              }}
              formatter={(value: number) => `$${value.toLocaleString()}`}
            />
            <Legend 
              wrapperStyle={{ color: 'white' }}
            />
            <Line 
              type="monotone" 
              dataKey="online" 
              stroke="#a7ff83" 
              strokeWidth={3}
              name="Online"
              dot={{ fill: '#a7ff83', r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="inStore" 
              stroke="#4a9eff" 
              strokeWidth={3}
              name="In-Store"
              dot={{ fill: '#4a9eff', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bubble Chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10">
          <h2 className="text-lg text-white mb-6">Phân tích Khách hàng Theo Giá trị & Tần suất</h2>
          
          <ResponsiveContainer width="100%" height={400}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                type="number" 
                dataKey="frequency" 
                name="Visit Frequency"
                stroke="rgba(255,255,255,0.6)"
                style={{ fontSize: '12px' }}
                label={{ value: 'Visit Frequency (times/month)', position: 'bottom', fill: 'rgba(255,255,255,0.6)' }}
              />
              <YAxis 
                type="number" 
                dataKey="ltv" 
                name="Lifetime Value"
                stroke="rgba(255,255,255,0.6)"
                style={{ fontSize: '12px' }}
                tickFormatter={(value) => `$${value}`}
                label={{ value: 'Lifetime Value ($)', angle: -90, position: 'left', fill: 'rgba(255,255,255,0.6)' }}
              />
              <ZAxis type="number" dataKey="customers" range={[100, 1000]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#16213e',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  color: 'white',
                }}
                formatter={(value: number, name: string) => {
                  if (name === 'Lifetime Value') return `$${value}`;
                  if (name === 'Visit Frequency') return `${value}x/month`;
                  if (name === 'customers') return `${value} customers`;
                  return value;
                }}
              />
              <Scatter name="Customer Segments" data={segmentData}>
                {segmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 mt-4 justify-center">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#a7ff83]" />
              <span className="text-sm text-white/80">VIPs</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#ff6347]" />
              <span className="text-sm text-white/80">At-Risk</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#4a9eff]" />
              <span className="text-sm text-white/80">New Customers</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#9ca3af]" />
              <span className="text-sm text-white/80">Low-Value</span>
            </div>
          </div>
        </div>

        {/* CRM Panel */}
        <div className="space-y-4">
          <div className="p-6 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10">
            <h3 className="text-white mb-4">Customer Insights</h3>
            
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-[#a7ff83]/10 border border-[#a7ff83]/20">
                <p className="text-xs text-white/60 mb-1">VIP Segment</p>
                <p className="text-lg text-[#a7ff83]">1,050 customers</p>
                <p className="text-xs text-white/60 mt-1">Avg LTV: $3,200</p>
              </div>

              <div className="p-4 rounded-lg bg-[#ff6347]/10 border border-[#ff6347]/20">
                <p className="text-xs text-white/60 mb-1">At-Risk Segment</p>
                <p className="text-lg text-[#ff6347]">1,150 customers</p>
                <p className="text-xs text-white/60 mt-1">Needs Re-engagement</p>
              </div>

              <div className="p-4 rounded-lg bg-[#4a9eff]/10 border border-[#4a9eff]/20">
                <p className="text-xs text-white/60 mb-1">New Customers</p>
                <p className="text-lg text-[#4a9eff]">2,550 customers</p>
                <p className="text-xs text-white/60 mt-1">High Growth Potential</p>
              </div>
            </div>

            <button
              onClick={() => setShowSegmentData(true)}
              className="w-full mt-6 px-4 py-3 rounded-lg bg-[#a7ff83] text-black hover:bg-[#95e871] transition-colors flex items-center justify-center gap-2 shadow-[4px_4px_8px_rgba(0,0,0,0.3)]"
            >
              <Eye className="w-4 h-4" />
              View Customer Segment Data
            </button>
          </div>

          <div className="p-6 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10">
            <h3 className="text-white mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 rounded-lg bg-white/5 text-sm text-white/80 hover:bg-white/10 transition-colors text-left">
                Export Segment Report
              </button>
              <button className="w-full px-4 py-2 rounded-lg bg-white/5 text-sm text-white/80 hover:bg-white/10 transition-colors text-left">
                Create Campaign
              </button>
              <button className="w-full px-4 py-2 rounded-lg bg-white/5 text-sm text-white/80 hover:bg-white/10 transition-colors text-left">
                Schedule Email
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Segment Dialog */}
      {showSegmentData && (
        <CustomerSegmentDialog onClose={() => setShowSegmentData(false)} />
      )}
    </div>
  );
}
