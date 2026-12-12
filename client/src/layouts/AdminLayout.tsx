import React, { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  ClipboardList,
  Wrench,
  Users,
  FileUser,
  MessageSquareHeart,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const ADMIN_LINKS = [
  { to: '/admin', label: 'ড্যাশবোর্ড', icon: LayoutDashboard, end: true },
  { to: '/admin/bookings', label: 'বুকিং ম্যানেজমেন্ট', icon: ClipboardList },
  { to: '/admin/services', label: 'সার্ভিস ও ক্যাটাগরি', icon: Wrench },
  { to: '/admin/technicians', label: 'টেকনিশিয়ান টিম', icon: Users },
  { to: '/admin/applications', label: 'কর্মী আবেদন', icon: FileUser },
  { to: '/admin/reviews', label: 'গ্রাহক মতামত', icon: MessageSquareHeart },
  { to: '/admin/settings', label: 'ওয়েবসাইট সেটিংস', icon: Settings },
];

export const AdminLayout: React.FC = () => {
  const { admin, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    showToast('সফলভাবে লগআউট হয়েছে।', 'info');
    navigate('/admin/login');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full justify-between p-4 bg-[#15181E] text-white">
      <div>
        <div className="pb-4 mb-5 border-b border-white/10 flex items-center justify-between">
          <BrandLogo variant="light" showSubtitle={false} />
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-white/10"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="space-y-1.5">
          {ADMIN_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `min-h-[44px] px-3.5 rounded-xl flex items-center gap-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#5B14E8] text-white'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-white/10 space-y-2">
        <div className="px-3 py-2 rounded-xl bg-white/5 text-xs">
          <p className="font-semibold text-white truncate">{admin?.name}</p>
          <p className="text-gray-400 truncate">{admin?.email}</p>
        </div>
        <Link
          to="/"
          className="min-h-[44px] px-3.5 rounded-xl flex items-center gap-2.5 text-sm text-gray-300 hover:bg-white/10"
        >
          <ExternalLink className="w-4 h-4" />
          <span>পাবলিক ওয়েবসাইট দেখুন</span>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full min-h-[44px] px-3.5 rounded-xl flex items-center gap-2.5 text-sm text-red-300 hover:bg-red-500/15 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>লগআউট</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#FFF4EC]/40 text-[#15181E]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="fixed top-0 left-0 bottom-0 w-64 z-10">
            <SidebarContent />
          </aside>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-white border-b border-[#ECE6E0] px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[#ECE6E0]"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-heading font-bold text-lg text-[#15181E]">Rabbit Service — অ্যাডমিন</h1>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#DFF1F5] text-[#0F1448] text-xs font-bold uppercase">
            {admin?.role}
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
