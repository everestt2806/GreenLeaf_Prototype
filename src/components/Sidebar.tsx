import { LayoutDashboard, Package, TrendingUp, Leaf } from 'lucide-react';

interface SidebarProps {
  currentPage: 'dashboard' | 'inventory' | 'sales';
  onNavigate: (page: 'dashboard' | 'inventory' | 'sales') => void;
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard' as const, label: 'Operations Dashboard', icon: LayoutDashboard },
    { id: 'inventory' as const, label: 'Inventory & SCM', icon: Package },
    { id: 'sales' as const, label: 'Sales & CRM', icon: TrendingUp },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#0d1628] border-r border-white/10">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#a7ff83]/20 flex items-center justify-center">
            <Leaf className="w-6 h-6 text-[#a7ff83]" />
          </div>
          <div>
            <h1 className="text-[#a7ff83] tracking-tight">GreenLeaf</h1>
            <p className="text-xs text-white/60">Decision Cockpit</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-[#a7ff83]/10 text-[#a7ff83] shadow-[inset_2px_2px_5px_rgba(0,0,0,0.3),inset_-2px_-2px_5px_rgba(255,255,255,0.05)]'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer Info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
        <div className="text-xs text-white/50">
          <p>Last Updated</p>
          <p className="text-white/70">Nov 28, 2025 • 14:30</p>
        </div>
      </div>
    </aside>
  );
}
