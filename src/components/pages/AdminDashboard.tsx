import React from 'react';
import { Users, Info, X } from 'lucide-react';

export const AdminDashboard: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 py-24" dir="rtl">
    <div className="flex justify-between items-center mb-12">
      <h2 className="text-3xl font-bold text-stone-900">لوحة تحكم الشهادات</h2>
      <button className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2">
        <Users size={20} />
        إصدار شهادة جديدة
      </button>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
      {[
        { l: 'إجمالي الشهادات', v: '1,254', c: 'text-blue-600' },
        { l: 'شهادات نشطة', v: '1,240', c: 'text-emerald-600' },
        { l: 'شهادات ملغاة', v: '14', c: 'text-red-600' },
        { l: 'طلبات قيد الانتظار', v: '45', c: 'text-amber-600' },
      ].map((s, i) => (
        <div key={i} className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm">
          <p className="text-xs text-stone-400 mb-1">{s.l}</p>
          <p className={`text-2xl font-black ${s.c}`}>{s.v}</p>
        </div>
      ))}
    </div>
    <div className="bg-white rounded-3xl border border-stone-100 shadow-lg overflow-hidden">
      <table className="w-full text-right border-collapse">
        <thead>
          <tr className="bg-stone-50 border-b border-stone-100">
            <th className="px-6 py-4 text-sm font-bold text-stone-600">الرقم التسلسلي</th>
            <th className="px-6 py-4 text-sm font-bold text-stone-600">اسم الحامل</th>
            <th className="px-6 py-4 text-sm font-bold text-stone-600">النوع</th>
            <th className="px-6 py-4 text-sm font-bold text-stone-600">التاريخ</th>
            <th className="px-6 py-4 text-sm font-bold text-stone-600">الحالة</th>
            <th className="px-6 py-4 text-sm font-bold text-stone-600">الإجراءات</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-50">
          {[1, 2, 3, 4, 5].map(i => (
            <tr key={i} className="hover:bg-stone-50/50 transition-colors">
              <td className="px-6 py-4 font-mono text-xs">KW-2024-00{i}</td>
              <td className="px-6 py-4 text-sm font-bold">مستخدم تجريبي {i}</td>
              <td className="px-6 py-4 text-xs text-stone-500">شهادة تطوع</td>
              <td className="px-6 py-4 text-xs text-stone-500">2024/03/11</td>
              <td className="px-6 py-4">
                <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold">نشط</span>
              </td>
              <td className="px-6 py-4 flex gap-2">
                <button className="p-2 text-stone-400 hover:text-blue-600"><Info size={16} /></button>
                <button className="p-2 text-stone-400 hover:text-red-600"><X size={16} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
