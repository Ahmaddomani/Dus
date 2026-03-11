import React, { useState } from 'react';
import { ShieldCheck, Search, QrCode, CheckCircle, Download, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Certificate } from '../../types';

export const VerifyPage: React.FC = () => {
  const [certId, setCertId] = useState('');
  const [result, setResult] = useState<Certificate | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleVerify = async () => {
    if (!certId) return;
    setLoading(true);
    setError('');
    setResult(null);

    // Simulate API call
    setTimeout(() => {
      if (certId === 'KW-2024-001') {
        setResult({
          id: 'KW-2024-001',
          holderName: 'أحمد محمد علي',
          type: 'شهادة تطوع - مشروع سقيا الأمل',
          issueDate: '2024-01-15',
          status: 'valid'
        });
      } else {
        setError('عذراً، لم يتم العثور على شهادة بهذا الرقم. يرجى التأكد من الرقم والمحاولة مرة أخرى.');
      }
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-24 min-h-[80vh]" dir="rtl">
      <div className="text-center mb-16 space-y-4">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <ShieldCheck size={40} />
        </div>
        <h2 className="text-4xl font-bold text-stone-900">نظام التحقق من الشهادات</h2>
        <p className="text-stone-500">أدخل الرقم التسلسلي للشهادة للتأكد من صحتها وبياناتها.</p>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-stone-100 shadow-xl space-y-8">
        <div className="space-y-4">
          <label className="block text-sm font-bold text-stone-700 mr-2">رقم الشهادة</label>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
              <input 
                type="text" 
                value={certId}
                onChange={(e) => setCertId(e.target.value)}
                placeholder="مثال: KW-2024-001"
                className="w-full bg-stone-50 border-2 border-stone-100 rounded-2xl py-4 pr-12 pl-4 focus:border-emerald-500 focus:ring-0 transition-all text-lg font-mono"
              />
            </div>
            <button 
              onClick={handleVerify}
              disabled={loading}
              className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-300 text-white px-10 py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2"
            >
              {loading ? 'جاري التحقق...' : 'تحقق الآن'}
            </button>
          </div>
          <div className="flex items-center gap-2 text-stone-400 text-sm mr-2">
            <QrCode size={16} />
            <span>يمكنك أيضاً مسح رمز QR الموجود على الشهادة مباشرة.</span>
          </div>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-center font-medium"
            >
              {error}
            </motion.div>
          )}

          {result && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 bg-emerald-50/50 border-2 border-emerald-100 rounded-[2rem] space-y-6 relative overflow-hidden"
            >
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-200/20 blur-3xl rounded-full"></div>
              
              <div className="flex justify-between items-start relative z-10">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">نتيجة التحقق</span>
                  <h3 className="text-2xl font-bold text-stone-900">{result.holderName}</h3>
                </div>
                <div className="bg-emerald-600 text-white px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <CheckCircle size={14} />
                  شهادة معتمدة
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                <div className="space-y-1">
                  <p className="text-xs text-stone-400">نوع الشهادة</p>
                  <p className="font-bold text-stone-800">{result.type}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-stone-400">تاريخ الإصدار</p>
                  <p className="font-bold text-stone-800">{result.issueDate}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-stone-400">الرقم التسلسلي</p>
                  <p className="font-mono font-bold text-stone-800">{result.id}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-stone-400">حالة الشهادة</p>
                  <p className="font-bold text-emerald-600">نشطة وصحيحة</p>
                </div>
              </div>

              <div className="pt-6 border-t border-emerald-100 flex flex-wrap gap-4 relative z-10">
                <button className="flex-1 bg-white border border-emerald-200 text-emerald-700 px-6 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-emerald-50 transition-colors">
                  <Download size={18} />
                  تحميل نسخة PDF
                </button>
                <button className="flex-1 bg-white border border-emerald-200 text-emerald-700 px-6 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-emerald-50 transition-colors">
                  <Mail size={18} />
                  إرسال للبريد
                </button>
              </div>

              {/* Digital Seal Mockup */}
              <div className="absolute bottom-4 left-4 opacity-10 pointer-events-none">
                <ShieldCheck size={120} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
