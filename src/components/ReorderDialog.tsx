import { X, TrendingUp, Package, Truck } from 'lucide-react';
import { useState } from 'react';

interface ReorderDialogProps {
  item: {
    id: string;
    productName: string;
    category: string;
    supplier: string;
    dailyAvgSales: number;
    stockOnHand: number;
  };
  onClose: () => void;
}

export function ReorderDialog({ item, onClose }: ReorderDialogProps) {
  const suggestedQuantity = Math.ceil(item.dailyAvgSales * 7);
  const [quantity, setQuantity] = useState(suggestedQuantity);

  const supplierInfo = {
    S51: { name: 'Local Bakery Co.', leadTime: '1-2 days' },
    S52: { name: 'Organic Pantry Supplier', leadTime: '3-4 days' },
    S53: { name: 'Fresh Produce Farms', leadTime: '1 day' },
    S54: { name: 'Eco Household Goods', leadTime: '2-3 days' },
  };

  const supplier = supplierInfo[item.supplier as keyof typeof supplierInfo];

  const handleSubmit = () => {
    // Mock submit
    alert(`Order placed: ${quantity} units of ${item.productName} from ${supplier.name}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#16213e] border border-white/10 rounded-2xl max-w-lg w-full p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-xl text-[#a7ff83] mb-1">Đề xuất Đặt hàng Tự động</h2>
            <p className="text-sm text-white/60">{item.productName} ({item.id})</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5 text-white/60" />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-lg bg-white/5 border border-white/10">
            <Package className="w-5 h-5 text-[#a7ff83] mb-2" />
            <p className="text-xs text-white/60">Current Stock</p>
            <p className="text-lg text-white">{item.stockOnHand}</p>
          </div>
          <div className="p-4 rounded-lg bg-white/5 border border-white/10">
            <TrendingUp className="w-5 h-5 text-[#a7ff83] mb-2" />
            <p className="text-xs text-white/60">Daily Avg</p>
            <p className="text-lg text-white">{item.dailyAvgSales}</p>
          </div>
          <div className="p-4 rounded-lg bg-white/5 border border-white/10">
            <Truck className="w-5 h-5 text-[#a7ff83] mb-2" />
            <p className="text-xs text-white/60">Suggested Qty</p>
            <p className="text-lg text-[#a7ff83]">{suggestedQuantity}</p>
          </div>
        </div>

        {/* Supplier Info */}
        <div className="p-4 rounded-lg bg-[#a7ff83]/10 border border-[#a7ff83]/20 mb-6">
          <p className="text-xs text-white/60 mb-1">Supplier (Auto-selected)</p>
          <p className="text-white">{supplier.name}</p>
          <p className="text-xs text-white/60 mt-1">ID: {item.supplier}</p>
          <p className="text-xs text-[#a7ff83] mt-2">Lead Time: {supplier.leadTime}</p>
        </div>

        {/* Quantity Input */}
        <div className="mb-6">
          <label className="text-sm text-white/80 mb-2 block">Adjust Quantity</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
            min="1"
            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#a7ff83]/50"
          />
          <p className="text-xs text-white/50 mt-2">
            Based on 7-day supply calculation ({item.dailyAvgSales} × 7 = {suggestedQuantity} units)
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-3 rounded-lg bg-[#a7ff83] text-black hover:bg-[#95e871] transition-colors shadow-[4px_4px_8px_rgba(0,0,0,0.3)]"
          >
            Confirm Order
          </button>
        </div>
      </div>
    </div>
  );
}
