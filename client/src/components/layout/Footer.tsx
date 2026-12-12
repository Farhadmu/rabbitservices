import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ArrowUp, Mail, MapPin, Clock, Facebook, Instagram } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { WarrantyModal } from '../common/UiStates';
import { useSiteData } from '../../context/SettingsContext';

export const Footer: React.FC = () => {
  const { settings, categories } = useSiteData();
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
    'আসসালামু আলাইকুম, আমি Rabbit Service থেকে একটি সার্ভিস সম্পর্কে জানতে চাই।'
  )}`;

  return (
    <>
      <footer className="bg-[#15181E] text-gray-300 pt-14 pb-24 lg:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            {/* Column 1: Brand */}
            <div className="space-y-4">
              <BrandLogo variant="light" />
              <p className="text-sm text-gray-400 leading-relaxed">
                বাসা, অফিস ও নতুন নির্মিত প্রপার্টির মেরামত, রক্ষণাবেক্ষণ, ইনস্টলেশন ও সম্পূর্ণ প্রপার্টি সলিউশন।
                আপনার প্রয়োজনে, আমরা হাজির।
              </p>
              <div className="flex items-center gap-3 pt-1">
                {settings.socialLinks?.facebook && (
                  <a
                    href={settings.socialLinks.facebook}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Rabbit Service Facebook"
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#FF5A1F] text-white flex items-center justify-center transition-colors"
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
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#FF5A1F] text-white flex items-center justify-center transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Column 2: Services */}
            <div>
              <h3 className="font-heading text-white text-lg font-bold mb-4">সার্ভিস সমূহ</h3>
              <ul className="space-y-2.5 text-sm">
                {categories.map((cat) => (
                  <li key={cat._id}>
                    <Link
                      to={`/services?category=${cat.slug}`}
                      className="text-gray-400 hover:text-[#FF5A1F] transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/services/ac-servicing-repair" className="text-gray-400 hover:text-[#FF5A1F] transition-colors">
                    এসি সার্ভিসিং ও রিপেয়ার
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/refrigerator-freezer-repair"
                    className="text-gray-400 hover:text-[#FF5A1F] transition-colors"
                  >
                    রেফ্রিজারেটর ও ফ্রিজার রিপেয়ার
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Quick Links */}
            <div>
              <h3 className="font-heading text-white text-lg font-bold mb-4">দ্রুত লিঙ্ক</h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/solutions" className="text-gray-400 hover:text-[#FF5A1F] transition-colors">
                    আমাদের সলিউশন
                  </Link>
                </li>
                <li>
                  <Link to="/team" className="text-gray-400 hover:text-[#FF5A1F] transition-colors">
                    আমাদের টিম
                  </Link>
                </li>
                <li>
                  <Link to="/track-booking" className="text-gray-400 hover:text-[#FF5A1F] transition-colors">
                    বুকিং ট্র্যাক
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setWarrantyOpen(true)}
                    className="text-gray-400 hover:text-[#FF5A1F] transition-colors cursor-pointer"
                  >
                    ৫ দিনের গ্যারান্টি শর্ত
                  </button>
                </li>
                <li>
                  <Link to="/about" className="text-gray-400 hover:text-[#FF5A1F] transition-colors">
                    আমাদের সম্পর্কে
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="text-gray-400 hover:text-[#FF5A1F] transition-colors">
                    অ্যাডমিন প্যানেল
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact */}
            <div>
              <h3 className="font-heading text-white text-lg font-bold mb-4">যোগাযোগ</h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-1" />
                  <a href={`tel:${cleanPhone}`} className="hover:text-white transition-colors">
                    {settings.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-1" />
                  <a href={`mailto:${settings.email}`} className="hover:text-white transition-colors">
                    {settings.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-1" />
                  <span>{settings.officeAddress}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-1" />
                  <span>{settings.businessHours}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-7 text-center text-xs sm:text-sm text-gray-400">
            © ২০২৬ Rabbit Service · ডিজাইন ও ডেভেলপমেন্ট:{' '}
            <a
              href="https://biswasitfirm.com"
              target="_blank"
              rel="noreferrer"
              className="text-[#FF5A1F] hover:underline font-medium"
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
            className="w-11 h-11 rounded-xl bg-[#0F4C5C] text-white shadow-lg flex items-center justify-center hover:bg-[#0b3945] transition-colors cursor-pointer"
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
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#ECE6E0] px-3 py-2 flex items-center gap-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <a href={`tel:${cleanPhone}`} className="btn-primary flex-1 text-sm">
          <Phone className="w-4 h-4" />
          <span>কল করুন</span>
        </a>
        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-teal flex-1 text-sm">
          <MessageCircle className="w-4 h-4" />
          <span>হোয়াটসঅ্যাপ</span>
        </a>
      </div>

      <WarrantyModal open={warrantyOpen} onClose={() => setWarrantyOpen(false)} />
    </>
  );
};
