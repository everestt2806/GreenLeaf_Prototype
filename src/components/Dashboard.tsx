import { TrendingUp, TrendingDown, AlertTriangle, Users } from 'lucide-react';
import { ResponsiveContainer, Treemap, Cell } from 'recharts';

interface DashboardProps {
  onNavigate: (page: 'inventory') => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const kpiData = [
    {
      title: 'Total Revenue (Online + POS)',
      value: '$1.25M',
      change: '+8.5%',
      isPositive: true,
      icon: TrendingUp,
    },
    {
      title: 'Total Value Wasted',
      value: '$8,500',
      change: '+15%',
      isPositive: false,
      icon: TrendingDown,
    },
    {
      title: 'Critical Stock Items',
      value: '12',
      change: 'Items',
      isPositive: false,
      icon: AlertTriangle,
    },
    {
      title: 'Repeat Customer Rate',
      value: '45%',
      change: '+2.3%',
      isPositive: true,
      icon: Users,
    },
  ];

  // Heatmap data
  const categories = ['Produce', 'Bakery', 'Pantry', 'Household'];
  const locations = ['Downtown', 'West End', 'Northside', 'Shopify'];
  
  const heatmapData = [
    { location: 'Downtown', category: 'Produce', value: 85 },
    { location: 'Downtown', category: 'Bakery', value: 72 },
    { location: 'Downtown', category: 'Pantry', value: 65 },
    { location: 'Downtown', category: 'Household', value: 58 },
    { location: 'West End', category: 'Produce', value: 78 },
    { location: 'West End', category: 'Bakery', value: 68 },
    { location: 'West End', category: 'Pantry', value: 75 },
    { location: 'West End', category: 'Household', value: 62 },
    { location: 'Northside', category: 'Produce', value: 92 },
    { location: 'Northside', category: 'Bakery', value: 45 },
    { location: 'Northside', category: 'Pantry', value: 70 },
    { location: 'Northside', category: 'Household', value: 55 },
    { location: 'Shopify', category: 'Produce', value: 88 },
    { location: 'Shopify', category: 'Bakery', value: 35 },
    { location: 'Shopify', category: 'Pantry', value: 82 },
    { location: 'Shopify', category: 'Household', value: 78 },
  ];

  // Treemap data for spoilage
  const spoilageData = [
    {
      name: 'Bakery',
      children: [
        { name: 'S51', size: 2400, percentage: 12.5 },
        { name: 'S52', size: 800, percentage: 4.2 },
      ],
    },
    {
      name: 'Produce',
      children: [
        { name: 'S53', size: 3200, percentage: 15.8 },
        { name: 'S54', size: 1200, percentage: 6.3 },
      ],
    },
    {
      name: 'Pantry',
      children: [
        { name: 'S51', size: 600, percentage: 3.1 },
        { name: 'S55', size: 400, percentage: 2.1 },
      ],
    },
  ];

  const getHeatColor = (value: number) => {
    if (value >= 80) return '#a7ff83';
    if (value >= 60) return '#78d15a';
    if (value >= 40) return '#4a9934';
    return '#2d5f20';
  };

  const getSpoilageColor = (percentage: number) => {
    if (percentage >= 12) return '#ff6347';
    if (percentage >= 8) return '#ff8c5a';
    if (percentage >= 5) return '#ffb366';
    return '#ffd699';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-[#a7ff83] mb-2">Unified Operations Dashboard</h1>
        <p className="text-white/60">Tổng quan Hợp nhất và Cảnh báo Rủi ro</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <div
              key={index}
              className="relative p-6 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 shadow-[8px_8px_16px_rgba(0,0,0,0.3),-8px_-8px_16px_rgba(255,255,255,0.02)]"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl ${kpi.isPositive ? 'bg-[#a7ff83]/10' : 'bg-[#ff6347]/10'}`}>
                  <Icon className={`w-5 h-5 ${kpi.isPositive ? 'text-[#a7ff83]' : 'text-[#ff6347]'}`} />
                </div>
                <div className={`text-xs px-2 py-1 rounded ${kpi.isPositive ? 'bg-[#a7ff83]/20 text-[#a7ff83]' : 'bg-[#ff6347]/20 text-[#ff6347]'}`}>
                  {kpi.change}
                </div>
              </div>
              <h3 className="text-2xl text-white mb-1">{kpi.value}</h3>
              <p className="text-sm text-white/60">{kpi.title}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Heatmap */}
        <div className="p-6 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10">
          <h2 className="text-lg text-white mb-4">Phân tích Hiệu suất Bán hàng Theo Địa điểm & Danh mục</h2>
          
          <div className="space-y-3">
            {locations.map((location) => (
              <div key={location}>
                <p className="text-xs text-white/60 mb-2">{location}</p>
                <div className="grid grid-cols-4 gap-2">
                  {categories.map((category) => {
                    const data = heatmapData.find(
                      (d) => d.location === location && d.category === category
                    );
                    return (
                      <div
                        key={`${location}-${category}`}
                        className="p-4 rounded-lg transition-all hover:scale-105 cursor-pointer"
                        style={{ backgroundColor: getHeatColor(data?.value || 0) }}
                      >
                        <p className="text-xs text-black/70">{category}</p>
                        <p className="text-lg text-black">{data?.value}%</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Treemap for Spoilage */}
        <div className="p-6 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10">
          <h2 className="text-lg text-white mb-4">Phân tích Giá trị Lỗ hỏng theo Danh mục & Nhà cung cấp</h2>
          
          <div className="space-y-4">
            {spoilageData.map((category) => (
              <div key={category.name}>
                <p className="text-sm text-white/80 mb-2">{category.name}</p>
                <div className="grid grid-cols-2 gap-2">
                  {category.children.map((supplier) => (
                    <div
                      key={supplier.name}
                      className="p-4 rounded-lg transition-all hover:scale-105 cursor-pointer"
                      style={{ backgroundColor: getSpoilageColor(supplier.percentage) }}
                    >
                      <p className="text-xs text-black/70">Supplier {supplier.name}</p>
                      <p className="text-lg text-black">${supplier.size.toLocaleString()}</p>
                      <p className="text-xs text-black/60">{supplier.percentage}% waste</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts Panel */}
      <div className="p-6 rounded-2xl backdrop-blur-lg bg-[#ff6347]/10 border border-[#ff6347]/30">
        <div className="flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-[#ff6347] flex-shrink-0 mt-1" />
          <div className="flex-1">
            <h3 className="text-[#ff6347] mb-2">CRITICAL: Organic Strawberries (P107) Spoilage {'>'} 10%</h3>
            <p className="text-sm text-white/70 mb-4">
              Tỉ lệ hư hỏng đã vượt ngưỡng cảnh báo. Cần xem xét lại quy trình quản lý chuỗi cung ứng.
            </p>
            <button
              onClick={() => onNavigate('inventory')}
              className="px-4 py-2 rounded-lg bg-[#ff6347] text-white hover:bg-[#ff4d2d] transition-colors shadow-[4px_4px_8px_rgba(0,0,0,0.3),-2px_-2px_6px_rgba(255,255,255,0.05)]"
            >
              Trigger SCM Review
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
