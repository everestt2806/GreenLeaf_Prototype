import { X, ArrowUpDown } from 'lucide-react';
import { useState } from 'react';

interface CustomerSegmentDialogProps {
  onClose: () => void;
}

interface Customer {
  id: string;
  name: string;
  segment: string;
  ltv: number;
  ltvRank: number;
  frequency: number;
  lastPurchase: string;
}

export function CustomerSegmentDialog({ onClose }: CustomerSegmentDialogProps) {
  const [sortField, setSortField] = useState<keyof Customer>('ltvRank');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const customers: Customer[] = [
    { id: 'C001', name: 'Sarah Johnson', segment: 'VIP', ltv: 3800, ltvRank: 1, frequency: 20, lastPurchase: '2025-11-27' },
    { id: 'C002', name: 'Michael Chen', segment: 'VIP', ltv: 3200, ltvRank: 2, frequency: 18, lastPurchase: '2025-11-26' },
    { id: 'C003', name: 'Emily Rodriguez', segment: 'VIP', ltv: 2500, ltvRank: 3, frequency: 15, lastPurchase: '2025-11-25' },
    { id: 'C004', name: 'David Kim', segment: 'At-Risk', ltv: 2100, ltvRank: 4, frequency: 6, lastPurchase: '2025-10-15' },
    { id: 'C005', name: 'Jessica Taylor', segment: 'At-Risk', ltv: 1800, ltvRank: 5, frequency: 8, lastPurchase: '2025-10-20' },
    { id: 'C006', name: 'James Wilson', segment: 'At-Risk', ltv: 1500, ltvRank: 6, frequency: 5, lastPurchase: '2025-09-30' },
    { id: 'C007', name: 'Lisa Anderson', segment: 'New Customer', ltv: 820, ltvRank: 7, frequency: 4, lastPurchase: '2025-11-28' },
    { id: 'C008', name: 'Robert Martinez', segment: 'New Customer', ltv: 680, ltvRank: 8, frequency: 3, lastPurchase: '2025-11-24' },
    { id: 'C009', name: 'Amanda Brown', segment: 'New Customer', ltv: 450, ltvRank: 9, frequency: 2, lastPurchase: '2025-11-22' },
    { id: 'C010', name: 'Christopher Lee', segment: 'Low-Value', ltv: 480, ltvRank: 10, frequency: 5, lastPurchase: '2025-11-20' },
    { id: 'C011', name: 'Michelle Davis', segment: 'Low-Value', ltv: 350, ltvRank: 11, frequency: 4, lastPurchase: '2025-11-18' },
    { id: 'C012', name: 'Daniel Garcia', segment: 'Low-Value', ltv: 280, ltvRank: 12, frequency: 3, lastPurchase: '2025-11-15' },
  ];

  const handleSort = (field: keyof Customer) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedCustomers = [...customers].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    const modifier = sortDirection === 'asc' ? 1 : -1;
    
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return (aValue - bValue) * modifier;
    }
    return String(aValue).localeCompare(String(bValue)) * modifier;
  });

  const getSegmentColor = (segment: string) => {
    switch (segment) {
      case 'VIP':
        return 'bg-[#a7ff83]/20 text-[#a7ff83]';
      case 'At-Risk':
        return 'bg-[#ff6347]/20 text-[#ff6347]';
      case 'New Customer':
        return 'bg-[#4a9eff]/20 text-[#4a9eff]';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#16213e] border border-white/10 rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-white/10">
          <div>
            <h2 className="text-xl text-[#a7ff83] mb-1">Customer Segment Data</h2>
            <p className="text-sm text-white/60">Detailed customer information and rankings</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5 text-white/60" />
          </button>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto p-6">
          <table className="w-full">
            <thead className="sticky top-0 bg-[#16213e] z-10">
              <tr className="border-b border-white/10">
                <th className="text-left p-3 text-sm text-white/60">
                  <button
                    onClick={() => handleSort('id')}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    Customer ID
                    <ArrowUpDown className="w-4 h-4" />
                  </button>
                </th>
                <th className="text-left p-3 text-sm text-white/60">
                  <button
                    onClick={() => handleSort('name')}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    Name
                    <ArrowUpDown className="w-4 h-4" />
                  </button>
                </th>
                <th className="text-left p-3 text-sm text-white/60">
                  <button
                    onClick={() => handleSort('segment')}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    Segment
                    <ArrowUpDown className="w-4 h-4" />
                  </button>
                </th>
                <th className="text-left p-3 text-sm text-white/60">
                  <button
                    onClick={() => handleSort('ltvRank')}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    LTV Rank
                    <ArrowUpDown className="w-4 h-4" />
                  </button>
                </th>
                <th className="text-left p-3 text-sm text-white/60">
                  <button
                    onClick={() => handleSort('ltv')}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    Lifetime Value
                    <ArrowUpDown className="w-4 h-4" />
                  </button>
                </th>
                <th className="text-left p-3 text-sm text-white/60">
                  <button
                    onClick={() => handleSort('frequency')}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    Frequency
                    <ArrowUpDown className="w-4 h-4" />
                  </button>
                </th>
                <th className="text-left p-3 text-sm text-white/60">
                  <button
                    onClick={() => handleSort('lastPurchase')}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    Last Purchase
                    <ArrowUpDown className="w-4 h-4" />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedCustomers.map((customer) => (
                <tr key={customer.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="p-3 text-white/80">{customer.id}</td>
                  <td className="p-3 text-white">{customer.name}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded text-xs ${getSegmentColor(customer.segment)}`}>
                      {customer.segment}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className="px-2 py-1 rounded bg-white/5 text-white text-sm">
                      #{customer.ltvRank}
                    </span>
                  </td>
                  <td className="p-3 text-white">${customer.ltv.toLocaleString()}</td>
                  <td className="p-3 text-white/80">{customer.frequency}x/month</td>
                  <td className="p-3 text-white/60 text-sm">{customer.lastPurchase}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/10 flex justify-between items-center">
          <p className="text-sm text-white/60">
            Showing {sortedCustomers.length} customers
          </p>
          <div className="flex gap-3">
            <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors text-sm">
              Export CSV
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[#a7ff83] text-black hover:bg-[#95e871] transition-colors text-sm shadow-[4px_4px_8px_rgba(0,0,0,0.3)]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
