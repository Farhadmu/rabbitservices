import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, Link } from 'react-router-dom';
import { Phone, Menu, X, CalendarCheck, Sun, Moon, Globe, ArrowRight } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { useSiteData } from '../../context/SettingsContext';
import { usePreferences } from '../../context/PreferencesContext';

export const Header: React.FC = () => {
  const { settings } = useSiteData();
  const { lang, toggleLang, theme, toggleTheme, t } = usePreferences();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/', label: t('হোম', 'Home'), end: true },
    { to: '/services', label: t('সার্ভিস', 'Services') },
    { to: '/solutions', label: t('সলিউশন', 'Solutions') },
    { to: '/team', label: t('আমাদের টিম', 'Our Team') },
    { to: '/about', label: t('আমাদের সম্পর্কে', 'About') },
    { to: '/track-booking', label: t('বুকিং ট্র্যাক', 'Track') },
    { to: '/contact', label: t('যোগাযোগ', 'Contact') },
  ];

  const cleanPhone = (settings.phone || '01712345678').replace(/[^\d+]/g, '');

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#E5E1F2]">
      {/* Announcement Bar */}
      <div className="bg-[#0F1448] text-white text-xs py-1.5 px-4 text-center font-medium">
        <p className="max-w-7xl mx-auto truncate">
          {t(
            settings.announcementText,
            'One Call. Complete Property Solutions | Repairs • Maintenance • Construction | 5-Day Free Service Guarantee'
          )}
        </p>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[74px] flex items-center justify-between gap-3">
        <BrandLogo />

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-1.5" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-full text-[14px] font-semibold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-[#5B14E8] text-white shadow-sm'
                    : 'text-[#15182B] hover:text-[#5B14E8] hover:bg-[#F1EAFF]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls: Language + Theme + Call + Book */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          {/* Bangla / English Switcher */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch language"
            title={t('Switch to English', 'বাংলায় দেখুন')}
            className="min-h-[38px] px-3 rounded-full border border-[#E5E1F2] bg-[#F7F4FF] dark:bg-[#1A1F38] text-xs font-bold text-[#15182B] inline-flex items-center gap-1.5 hover:border-[#5B14E8] cursor-pointer transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-[#5B14E8]" />
            <span>{lang === 'bn' ? 'বাংলা | EN' : 'EN | বাংলা'}</span>
          </button>

          {/* Day / Night Theme Switcher */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle day or night mode"
            title={theme === 'light' ? t('নাইট মোড চালু করুন', 'Switch to Night Mode') : t('ডে মোড চালু করুন', 'Switch to Day Mode')}
            className="min-h-[38px] w-[38px] rounded-full border border-[#E5E1F2] bg-[#F7F4FF] dark:bg-[#1A1F38] text-[#15182B] inline-flex items-center justify-center hover:border-[#5B14E8] cursor-pointer transition-colors"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 text-[#5B14E8]" />
            ) : (
              <Sun className="w-4 h-4 text-[#FF8F1F]" />
            )}
          </button>

          {/* Phone Call Block matching Image 2 */}
          <a
            href={`tel:${cleanPhone}`}
            className="hidden 2xl:flex items-center gap-2 px-2 text-left group"
          >
            <span className="w-9 h-9 rounded-full bg-[#F1EAFF] text-[#5B14E8] flex items-center justify-center">
              <Phone className="w-4 h-4" />
            </span>
            <span className="leading-tight">
              <span className="block text-xs font-bold text-[#15182B] group-hover:text-[#5B14E8]">
                {settings.phone}
              </span>
              <span className="block text-[11px] text-[#5A627A]">
                {t('সার্ভিসের জন্য কল করুন', 'Call for Service')}
              </span>
            </span>
          </a>

          <Link to="/contact" className="btn-primary text-sm px-5">
            <span>{t('বুক করুন', 'Book Service')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Quick Toggles + Hamburger */}
        <div className="flex xl:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch language"
            className="lg:hidden min-h-[40px] px-2.5 rounded-full border border-[#E5E1F2] text-xs font-bold inline-flex items-center gap-1"
          >
            <Globe className="w-3.5 h-3.5 text-[#5B14E8]" />
            <span>{lang === 'bn' ? 'EN' : 'BN'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="lg:hidden min-h-[40px] w-[40px] rounded-full border border-[#E5E1F2] inline-flex items-center justify-center"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 text-[#5B14E8]" />
            ) : (
              <Sun className="w-4 h-4 text-[#FF8F1F]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[#E5E1F2] text-[#15182B] hover:border-[#5B14E8]"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      </header>

      {/* Slide-in Mobile Drawer rendered via Portal into document.body so backdrop-blur on header never clips it */}
      {mobileOpen &&
        createPortal(
          <div className="fixed inset-0 z-[100] xl:hidden">
            <div
              className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <aside className="fixed top-0 right-0 bottom-0 w-72 max-w-[85vw] bg-white dark:bg-[#13172B] shadow-2xl p-5 flex flex-col justify-between overflow-y-auto z-10">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#E5E1F2]">
                  <BrandLogo showSubtitle={false} />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl hover:bg-[#F1EAFF]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={toggleLang}
                    className="flex-1 min-h-[40px] rounded-xl border border-[#E5E1F2] text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <Globe className="w-3.5 h-3.5 text-[#5B14E8]" />
                    <span>{lang === 'bn' ? 'English' : 'বাংলা'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="flex-1 min-h-[40px] rounded-xl border border-[#E5E1F2] text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    {theme === 'light' ? (
                      <Moon className="w-3.5 h-3.5 text-[#5B14E8]" />
                    ) : (
                      <Sun className="w-3.5 h-3.5 text-[#FF8F1F]" />
                    )}
                    <span>{theme === 'light' ? 'Night' : 'Day'}</span>
                  </button>
                </div>

                <nav className="mt-5 flex flex-col gap-1.5" aria-label="Mobile Navigation">
                  {navItems.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `min-h-[44px] px-4 rounded-xl flex items-center text-[15px] font-medium ${
                          isActive
                            ? 'bg-[#F1EAFF] text-[#5B14E8] font-bold'
                            : 'text-[#15182B] hover:bg-[#F7F4FF]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#E5E1F2] space-y-2.5">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>{t('সার্ভিস বুক করুন', 'Book Service')}</span>
                </Link>
                <a href={`tel:${cleanPhone}`} className="btn-teal w-full">
                  <Phone className="w-4 h-4" />
                  <span>
                    {t('কল করুন', 'Call Now')} ({settings.phone})
                  </span>
                </a>
              </div>
            </aside>
          </div>,
          document.body
        )}
    </>
  );
};
