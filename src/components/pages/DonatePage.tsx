import React, { useState } from 'react';
import { Wallet } from 'lucide-react';

export const DonatePage: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState<string>('100');
  const [customAmount, setCustomAmount] = useState<string>('');

  const amounts = ['50', '100', '250', '500', '1000'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-24" dir="rtl">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-4xl font-bold text-stone-900">شارك في العطاء</h2>
        <p className="text-stone-500">تبرعك اليوم هو حياة جديدة لغيرك غداً.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-stone-100 shadow-lg">
            <h3 className="text-xl font-bold mb-6">اختر مبلغ التبرع</h3>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-4 mb-8">
              {amounts.map(val => (
                <button 
                  key={val} 
                  onClick={() => {
                    setSelectedAmount(val);
                    setCustomAmount('');
                  }}
                  className={`py-4 border-2 rounded-2xl font-bold transition-all ${
                    selectedAmount === val && !customAmount
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm'
                      : 'border-stone-100 hover:border-emerald-200 text-stone-600'
                  }`}
                >
                  {val} ر.س
                </button>
              ))}
            </div>
            <div className="relative mb-8">
              <input 
                type="number" 
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  setSelectedAmount('');
                }}
                placeholder="مبلغ آخر" 
                className={`w-full bg-stone-50 border-2 rounded-2xl p-4 pr-12 transition-all focus:ring-0 ${
                  customAmount ? 'border-emerald-500 bg-white' : 'border-stone-100'
                }`}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-stone-400">ر.س</span>
            </div>
            
            <h3 className="text-xl font-bold mb-6">وسيلة الدفع المتاحة</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="p-6 border-2 border-emerald-500 bg-emerald-50 rounded-2xl flex items-center gap-4 shadow-sm">
                <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                  <Wallet size={24} />
                </div>
                <div className="text-right">
                  <p className="font-bold text-emerald-900">شام كاش</p>
                  <p className="text-xs text-emerald-600 opacity-80">Sham Cash</p>
                </div>
                <div className="mr-auto">
                  <div className="w-5 h-5 rounded-full border-4 border-emerald-600 bg-white"></div>
                </div>
              </button>
            </div>
          </div>
        </div>
        <div className="space-y-8">
          <div className="bg-stone-900 text-white p-8 rounded-[2.5rem] shadow-xl">
            <h3 className="text-xl font-bold mb-6">ملخص التبرع</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm opacity-70">
                <span>المبلغ</span>
                <span>{customAmount || selectedAmount || '0'} ر.س</span>
              </div>
              <div className="flex justify-between text-sm opacity-70">
                <span>الرسوم التشغيلية</span>
                <span>0.00 ر.س</span>
              </div>
              <div className="pt-4 border-t border-white/10 flex justify-between font-bold text-lg">
                <span>الإجمالي</span>
                <span className="text-emerald-400">{customAmount || selectedAmount || '0'} ر.س</span>
              </div>
            </div>
            <button className="w-full bg-emerald-600 py-4 rounded-2xl font-bold hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-900/20">
              إتمام التبرع عبر شام كاش
            </button>
            <p className="text-[10px] text-center mt-4 opacity-50 leading-relaxed">
              جميع التبرعات تخضع لرقابة الجهات المختصة وتصل لمستحقيها بالكامل عبر نظام شام كاش المعتمد.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
