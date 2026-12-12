import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Phone, Menu, X, CalendarCheck } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { useSiteData } from '../../context/SettingsContext';

const NAV_ITEMS = [
  { to: '/', label: 'হোম', end: true },
  { to: '/services', label: 'সার্ভিস' },
  { to: '/solutions', label: 'আমাদের সলিউশন' },
  { to: '/team', label: 'আমাদের টিম' },
  { to: '/about', label: 'আমাদের সম্পর্কে' },
  { to: '/contact', label: 'যোগাযোগ' },
  { to: '/track-booking', label: 'বুকিং ট্র্যাক' },
];

export const Header: React.FC = () => {
  const { settings } = useSiteData();
  const [mobileOpen, setMobileOpen] = useState(false);

  const cleanPhone = (settings.phone || '01712345678').replace(/[^\d+]/g, '');

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-[#ECE6E0]">
      {/* Announcement Bar matching Screenshot 1 */}
      <div className="bg-[#0F4C5C] text-white text-xs py-2 px-4 text-center font-medium">
        <p className="max-w-7xl mx-auto truncate">{settings.announcementText}</p>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        <BrandLogo />

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-2 text-[15px] font-medium transition-colors whitespace-nowrap ${
                  isActive ? 'text-[#FF5A1F] font-semibold' : 'text-[#15181E] hover:text-[#FF5A1F]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#FF5A1F]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <Link
            to="/contact"
            className="btn-teal text-sm px-4"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>বুক করুন</span>
          </Link>
          <a
            href={`tel:${cleanPhone}`}
            className="btn-primary text-sm px-4"
          >
            <Phone className="w-4 h-4" />
            <span>কল করুন</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[#ECE6E0] text-[#15181E] hover:border-[#FF5A1F]"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Slide-in Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div
            className="fixed inset-0 bg-black/45"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="fixed top-0 right-0 bottom-0 w-72 max-w-[85vw] bg-white shadow-2xl p-5 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#ECE6E0]">
                <BrandLogo showSubtitle={false} />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl hover:bg-[#FFF4EC]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-5 flex flex-col gap-1.5" aria-label="Mobile Navigation">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `min-h-[44px] px-4 rounded-xl flex items-center text-[15px] font-medium ${
                        isActive
                          ? 'bg-[#FFE7DC] text-[#FF5A1F] font-semibold'
                          : 'text-[#15181E] hover:bg-[#FFF4EC]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#ECE6E0] space-y-2.5">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>BOOK A SERVICE</span>
              </Link>
              <a
                href={`tel:${cleanPhone}`}
                className="btn-teal w-full"
              >
                <Phone className="w-4 h-4" />
                <span>কল করুন ({settings.phone})</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
};
