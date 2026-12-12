import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ArrowUp, Mail, MapPin, Clock, Facebook, Instagram } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { WarrantyModal } from '../common/UiStates';
import { useSiteData } from '../../context/SettingsContext';
import { usePreferences } from '../../context/PreferencesContext';

export const Footer: React.FC = () => {
  const { settings, categories } = useSiteData();
  const { t } = usePreferences();
  const [showTop, setShowTop] = useState(false);
  const [warrantyOpen, setWarrantyOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cleanPhone = (settings.phone || '01712345678').replace(/[^\d+]/g, '');
  const whatsappNum = (settings.whatsapp || '8801712345678').replace(/[^\d]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNum}?text=${encodeURIComponent(
    t(
      'আসসালামু আলাইকুম, আমি Rabbit Service থেকে একটি সার্ভিস সম্পর্কে জানতে চাই।',
      'Hello, I would like to inquire about a service from Rabbit Service.'
    )
  )}`;

  return (
    <>
      <footer className="relative overflow-hidden bg-[#0B0E1D] text-gray-100 pt-14 pb-24 lg:pb-10 border-t border-white/10">
        {/* User-Provided Technician Drill & Toolbelt Footer Background */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <img
            src="/footer-bg.jpg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-[center_35%] opacity-75"
          />
          <div className="absolute inset-0 bg-[#0B0E1D]/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            {/* Column 1: Brand */}
            <div className="space-y-4">
              <BrandLogo variant="light" />
              <p className="text-sm text-gray-400 leading-relaxed">
                {t(
                  'বাসা, অফিস ও নতুন নির্মিত প্রপার্টির মেরামত, রক্ষণাবেক্ষণ, ইনস্টলেশন ও সম্পূর্ণ প্রপার্টি সলিউশন। আপনার প্রয়োজনে, আমরা হাজির।',
                  'Complete Home Maintenance, Repair, New Installation & Property Solutions for Residential, Commercial & Newly Constructed properties.'
                )}
              </p>
              <div className="flex items-center gap-3 pt-1">
                {settings.socialLinks?.facebook && (
                  <a
                    href={settings.socialLinks.facebook}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Rabbit Service Facebook"
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#5B14E8] text-white flex items-center justify-center transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                )}
                {settings.socialLinks?.instagram && (
                  <a
                    href={settings.socialLinks.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Rabbit Service Instagram"
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#5B14E8] text-white flex items-center justify-center transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Column 2: Services */}
            <div>
              <h3 className="font-heading text-white text-lg font-bold mb-4">
                {t('সার্ভিস সমূহ', 'Our Services')}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {categories.map((cat) => (
                  <li key={cat._id}>
                    <Link
                      to={`/services?category=${cat.slug}`}
                      className="text-gray-400 hover:text-[#9D7BFF] transition-colors"
                    >
                      {t(cat.name, cat.nameEn)}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/services/ac-servicing-repair" className="text-gray-400 hover:text-[#9D7BFF] transition-colors">
                    {t('এসি সার্ভিসিং ও রিপেয়ার', 'AC Servicing & Repair')}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/refrigerator-freezer-repair"
                    className="text-gray-400 hover:text-[#9D7BFF] transition-colors"
                  >
                    {t('রেফ্রিজারেটর ও ফ্রিজার রিপেয়ার', 'Refrigerator & Freezer Repair')}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Quick Links */}
            <div>
              <h3 className="font-heading text-white text-lg font-bold mb-4">
                {t('দ্রুত লিঙ্ক', 'Quick Links')}
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/solutions" className="text-gray-400 hover:text-[#9D7BFF] transition-colors">
                    {t('আমাদের সলিউশন', 'Our Solutions')}
                  </Link>
                </li>
                <li>
                  <Link to="/team" className="text-gray-400 hover:text-[#9D7BFF] transition-colors">
                    {t('আমাদের টিম', 'Our Team')}
                  </Link>
                </li>
                <li>
                  <Link to="/track-booking" className="text-gray-400 hover:text-[#9D7BFF] transition-colors">
                    {t('বুকিং ট্র্যাক', 'Track Booking')}
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setWarrantyOpen(true)}
                    className="text-gray-400 hover:text-[#9D7BFF] transition-colors cursor-pointer"
                  >
                    {t('৫ দিনের গ্যারান্টি শর্ত', '5-Day Guarantee Terms')}
                  </button>
                </li>
                <li>
                  <Link to="/about" className="text-gray-400 hover:text-[#9D7BFF] transition-colors">
                    {t('আমাদের সম্পর্কে', 'About Us')}
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="text-gray-400 hover:text-[#9D7BFF] transition-colors">
                    {t('অ্যাডমিন প্যানেল', 'Admin Panel')}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact */}
            <div>
              <h3 className="font-heading text-white text-lg font-bold mb-4">
                {t('যোগাযোগ', 'Contact')}
              </h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#7C4DFF] shrink-0 mt-1" />
                  <a href={`tel:${cleanPhone}`} className="hover:text-white transition-colors">
                    {settings.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#7C4DFF] shrink-0 mt-1" />
                  <a href={`mailto:${settings.email}`} className="hover:text-white transition-colors">
                    {settings.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#7C4DFF] shrink-0 mt-1" />
                  <span>{settings.officeAddress}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#7C4DFF] shrink-0 mt-1" />
                  <span>{settings.businessHours}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-7 text-center text-xs sm:text-sm text-gray-400">
            © ২০২৬ Rabbit Service · {t('ডিজাইন ও ডেভেলপমেন্ট:', 'Designed & Developed by:')}{' '}
            <a
              href="https://biswasitfirm.com"
              target="_blank"
              rel="noreferrer"
              className="text-[#9D7BFF] hover:underline font-medium"
            >
              Biswas IT Firm
            </a>
          </div>
        </div>
      </footer>

      {/* Desktop Floating Back-to-top + WhatsApp */}
      <div className="hidden lg:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="w-11 h-11 rounded-xl bg-[#0F1448] text-white shadow-lg flex items-center justify-center hover:bg-[#5B14E8] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-13 h-13 rounded-full bg-[#11603A] text-white shadow-xl flex items-center justify-center hover:scale-105 transition-transform"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
      </div>

      {/* Mobile Fixed Call & WhatsApp Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#E5E1F2] px-3 py-2 flex items-center gap-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <a href={`tel:${cleanPhone}`} className="btn-primary flex-1 text-sm">
          <Phone className="w-4 h-4" />
          <span>{t('কল করুন', 'Call Now')}</span>
        </a>
        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-teal flex-1 text-sm">
          <MessageCircle className="w-4 h-4" />
          <span>{t('হোয়াটসঅ্যাপ', 'WhatsApp')}</span>
        </a>
      </div>

      <WarrantyModal open={warrantyOpen} onClose={() => setWarrantyOpen(false)} />
    </>
  );
};
