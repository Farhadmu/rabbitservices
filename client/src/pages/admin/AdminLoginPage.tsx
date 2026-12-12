import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Lock, Mail, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { getApiErrorMessage } from '../../services/api';
import { BrandLogo } from '../../components/common/BrandLogo';
import { PageMeta } from '../../components/common/UiStates';

export const AdminLoginPage: React.FC = () => {
  const { admin, loading, login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const devAdminEmail = import.meta.env.DEV ? import.meta.env.VITE_DEV_ADMIN_EMAIL : '';
  const devAdminPassword = import.meta.env.DEV ? import.meta.env.VITE_DEV_ADMIN_PASSWORD : '';

  if (!loading && admin) {
    return <Navigate to="/admin" replace />;
  }

  const handleDevQuickLogin = async () => {
    if (!devAdminEmail || !devAdminPassword) return;
    setEmail(devAdminEmail);
    setPassword(devAdminPassword);
    setSubmitting(true);
    try {
      await login(devAdminEmail, devAdminPassword);
      showToast('অ্যাডমিন প্যানেলে স্বাগতম!', 'success');
      navigate('/admin', { replace: true });
    } catch (err) {
      showToast(getApiErrorMessage(err, 'ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।'), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      showToast('অ্যাডমিন প্যানেলে স্বাগতম!', 'success');
      navigate('/admin', { replace: true });
    } catch (err) {
      showToast(getApiErrorMessage(err, 'ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।'), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFF4EC] px-4 py-12">
      <PageMeta title="অ্যাডমিন লগইন | Rabbit Service" description="Rabbit Service সুরক্ষিত অ্যাডমিন পোর্টাল।" />

      <div className="w-full max-w-md bg-white rounded-3xl border border-[#ECE6E0] p-7 sm:p-9 shadow-xl space-y-6">
        <div className="text-center space-y-3">
          <div className="inline-block">
            <BrandLogo />
          </div>
          <h1 className="font-heading font-bold text-2xl text-[#15181E]">অ্যাডমিন প্যানেল লগইন</h1>
          <p className="text-xs text-[#5A6470]">
            অনুমোদিত অ্যাডমিন অ্যাকাউন্ট দিয়ে লগইন করুন। পাবলিক রেজিস্ট্রেশন নিষ্ক্রিয়।
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold mb-1">অ্যাডমিন ইমেইল</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#5A6470] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@rabbitservice.bd"
                className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-[#ECE6E0]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold mb-1">পাসওয়ার্ড</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#5A6470] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-[#ECE6E0]"
              />
            </div>
          </div>

          <button type="submit" disabled={submitting} className="btn-primary w-full">
            <ShieldCheck className="w-4 h-4" />
            <span>{submitting ? 'যাচাই হচ্ছে...' : 'লগইন করুন'}</span>
          </button>

          {import.meta.env.DEV && devAdminEmail && devAdminPassword && (
            <button
              type="button"
              disabled={submitting}
              onClick={handleDevQuickLogin}
              className="btn-teal w-full text-sm"
            >
              One-Click Dev Admin Login ({devAdminEmail})
            </button>
          )}
        </form>
      </div>
    </div>
  );
};
