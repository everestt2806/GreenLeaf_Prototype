import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Inventory } from './components/Inventory';
import { Sales } from './components/Sales';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'inventory' | 'sales'>('dashboard');

  return (
    <div className="flex min-h-screen bg-[#16213e] text-white">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1 ml-64 p-8">
        {currentPage === 'dashboard' && <Dashboard onNavigate={setCurrentPage} />}
        {currentPage === 'inventory' && <Inventory />}
        {currentPage === 'sales' && <Sales />}
      </main>
    </div>
  );
}
