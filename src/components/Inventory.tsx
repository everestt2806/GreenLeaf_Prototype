import { useState } from 'react';
import { Search, Filter, ArrowUpDown, X } from 'lucide-react';
import { ReorderDialog } from './ReorderDialog';

interface InventoryItem {
  id: string;
  productName: string;
  category: string;
  supplier: string;
  stockOnHand: number;
  unitsWasted: number;
  dailyAvgSales: number;
  daysSupply: number;
}

export function Inventory() {
  const [viewMode, setViewMode] = useState<'current' | 'forecast'>('current');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterSupplier, setFilterSupplier] = useState<string>('all');
  const [sortField, setSortField] = useState<keyof InventoryItem | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const inventoryData: InventoryItem[] = [
    {
      id: 'P107',
      productName: 'Organic Strawberries',
      category: 'Produce',
      supplier: 'S53',
      stockOnHand: 45,
      unitsWasted: 18,
      dailyAvgSales: 25,
      daysSupply: 1.8,
    },
    {
      id: 'B203',
      productName: 'Sourdough Bread',
      category: 'Bakery',
      supplier: 'S51',
      stockOnHand: 12,
      unitsWasted: 8,
      dailyAvgSales: 15,
      daysSupply: 0.8,
    },
    {
      id: 'P105',
      productName: 'Organic Kale',
      category: 'Produce',
      supplier: 'S53',
      stockOnHand: 80,
      unitsWasted: 5,
      dailyAvgSales: 10,
      daysSupply: 8,
    },
    {
      id: 'PT301',
      productName: 'Quinoa',
      category: 'Pantry',
      supplier: 'S52',
      stockOnHand: 150,
      unitsWasted: 2,
      dailyAvgSales: 8,
      daysSupply: 18.75,
    },
    {
      id: 'B205',
      productName: 'Croissants',
      category: 'Bakery',
      supplier: 'S51',
      stockOnHand: 0,
      unitsWasted: 12,
      dailyAvgSales: 20,
      daysSupply: 0,
    },
    {
      id: 'H401',
      productName: 'Eco Dish Soap',
      category: 'Household',
      supplier: 'S54',
      stockOnHand: 35,
      unitsWasted: 0,
      dailyAvgSales: 5,
      daysSupply: 7,
    },
    {
      id: 'P110',
      productName: 'Organic Tomatoes',
      category: 'Produce',
      supplier: 'S53',
      stockOnHand: 28,
      unitsWasted: 6,
      dailyAvgSales: 18,
      daysSupply: 1.5,
    },
    {
      id: 'PT305',
      productName: 'Organic Pasta',
      category: 'Pantry',
      supplier: 'S52',
      stockOnHand: 95,
      unitsWasted: 1,
      dailyAvgSales: 12,
      daysSupply: 7.9,
    },
  ];

  const getReorderStatus = (daysSupply: number) => {
    if (daysSupply === 0) return { status: 'red', label: 'OUT OF STOCK' };
    if (daysSupply < 3) return { status: 'yellow', label: 'LOW STOCK' };
    return { status: 'green', label: 'IN STOCK' };
  };

  const handleSort = (field: keyof InventoryItem) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  let filteredData = inventoryData.filter((item) => {
    const matchesSearch = item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    const matchesSupplier = filterSupplier === 'all' || item.supplier === filterSupplier;
    return matchesSearch && matchesCategory && matchesSupplier;
  });

  if (sortField) {
    filteredData = [...filteredData].sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];
      const modifier = sortDirection === 'asc' ? 1 : -1;
      
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return (aValue - bValue) * modifier;
      }
      return String(aValue).localeCompare(String(bValue)) * modifier;
    });
  }

  const categories = ['all', ...Array.from(new Set(inventoryData.map(item => item.category)))];
  const suppliers = ['all', ...Array.from(new Set(inventoryData.map(item => item.supplier)))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[#a7ff83] mb-2">Quản lý Tồn kho Thông minh & Đặt hàng</h1>
          <p className="text-white/60">Giám sát và tối ưu hóa quy trình đặt hàng</p>
        </div>

        {/* Toggle Switch */}
        <div className="flex items-center gap-2 p-1 rounded-lg bg-white/5 border border-white/10">
          <button
            onClick={() => setViewMode('current')}
            className={`px-4 py-2 rounded-lg text-sm transition-all ${
              viewMode === 'current'
                ? 'bg-[#a7ff83] text-black shadow-[4px_4px_8px_rgba(0,0,0,0.3)]'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Tồn kho Hiện tại
          </button>
          <button
            onClick={() => setViewMode('forecast')}
            className={`px-4 py-2 rounded-lg text-sm transition-all ${
              viewMode === 'forecast'
                ? 'bg-[#a7ff83] text-black shadow-[4px_4px_8px_rgba(0,0,0,0.3)]'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Dự báo 7 ngày
          </button>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
          <input
            type="text"
            placeholder="Tìm kiếm theo tên hoặc mã sản phẩm..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#a7ff83]/50"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-center gap-2"
        >
          <Filter className="w-5 h-5" />
          <span className="text-sm">Filters</span>
        </button>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="p-4 rounded-lg bg-white/5 border border-white/10 flex gap-4">
          <div className="flex-1">
            <label className="text-xs text-white/60 mb-2 block">Category</label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#a7ff83]/50"
            >
              {categories.map(cat => (
                <option key={cat} value={cat} className="bg-[#16213e]">
                  {cat === 'all' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <label className="text-xs text-white/60 mb-2 block">Supplier</label>
            <select
              value={filterSupplier}
              onChange={(e) => setFilterSupplier(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#a7ff83]/50"
            >
              {suppliers.map(sup => (
                <option key={sup} value={sup} className="bg-[#16213e]">
                  {sup === 'all' ? 'All Suppliers' : `Supplier ${sup}`}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={() => {
              setFilterCategory('all');
              setFilterSupplier('all');
              setShowFilters(false);
            }}
            className="self-end px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Table */}
      <div className="rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left p-4 text-sm text-white/60">
                  <button
                    onClick={() => handleSort('productName')}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    Product Name
                    <ArrowUpDown className="w-4 h-4" />
                  </button>
                </th>
                <th className="text-left p-4 text-sm text-white/60">
                  <button
                    onClick={() => handleSort('category')}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    Category
                    <ArrowUpDown className="w-4 h-4" />
                  </button>
                </th>
                <th className="text-left p-4 text-sm text-white/60">
                  <button
                    onClick={() => handleSort('stockOnHand')}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    Stock on Hand
                    <ArrowUpDown className="w-4 h-4" />
                  </button>
                </th>
                <th className="text-left p-4 text-sm text-white/60">
                  <button
                    onClick={() => handleSort('unitsWasted')}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    Units Wasted
                    <ArrowUpDown className="w-4 h-4" />
                  </button>
                </th>
                <th className="text-left p-4 text-sm text-white/60">
                  <button
                    onClick={() => handleSort('dailyAvgSales')}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    Daily Avg Sales
                    <ArrowUpDown className="w-4 h-4" />
                  </button>
                </th>
                <th className="text-left p-4 text-sm text-white/60">Reorder Status</th>
                <th className="text-left p-4 text-sm text-white/60">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item) => {
                const status = getReorderStatus(item.daysSupply);
                return (
                  <tr key={item.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <div>
                        <p className="text-white">{item.productName}</p>
                        <p className="text-xs text-white/50">{item.id}</p>
                      </div>
                    </td>
                    <td className="p-4 text-white/80">{item.category}</td>
                    <td className="p-4 text-white">{item.stockOnHand}</td>
                    <td className="p-4">
                      <span className={item.unitsWasted > 10 ? 'text-[#ff6347]' : 'text-white/60'}>
                        {item.unitsWasted}
                      </span>
                    </td>
                    <td className="p-4 text-white/80">{item.dailyAvgSales}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            status.status === 'green'
                              ? 'bg-[#a7ff83]'
                              : status.status === 'yellow'
                              ? 'bg-yellow-400'
                              : 'bg-[#ff6347]'
                          }`}
                        />
                        <span className="text-sm text-white/80">{status.label}</span>
                      </div>
                      <p className="text-xs text-white/50 mt-1">
                        {item.daysSupply.toFixed(1)} days supply
                      </p>
                    </td>
                    <td className="p-4">
                      {(status.status === 'yellow' || status.status === 'red') && (
                        <button
                          onClick={() => setSelectedItem(item)}
                          className="px-3 py-2 rounded-lg bg-[#a7ff83]/20 text-[#a7ff83] hover:bg-[#a7ff83]/30 transition-colors text-sm shadow-[4px_4px_8px_rgba(0,0,0,0.3),-2px_-2px_6px_rgba(255,255,255,0.05)]"
                        >
                          Smart Reorder
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reorder Dialog */}
      {selectedItem && (
        <ReorderDialog
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </div>
  );
}
