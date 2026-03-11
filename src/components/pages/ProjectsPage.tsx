import React from 'react';
import { PROJECTS } from '../../constants';

export const ProjectsPage: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 py-24" dir="rtl">
    <div className="text-center mb-16 space-y-4">
      <h2 className="text-4xl font-bold text-stone-900">مشاريعنا وبرامجنا</h2>
      <p className="text-stone-500">نعمل في مجالات متعددة لضمان شمولية الأثر.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[...PROJECTS, ...PROJECTS].map((p, i) => (
        <div key={i} className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden group">
          <div className="h-48 overflow-hidden relative">
            <img src={`${p.image}?v=${i}`} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-emerald-600">
              تنموي
            </div>
          </div>
          <div className="p-6 space-y-4">
            <h3 className="text-xl font-bold">{p.title}</h3>
            <p className="text-sm text-stone-500 leading-relaxed">{p.desc}</p>
            <div className="pt-4 border-t border-stone-50 flex justify-between items-center">
              <span className="text-xs text-stone-400">تم إنجاز 85%</span>
              <button className="text-emerald-600 text-sm font-bold">المزيد</button>
            </div>
            <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-[85%]"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);
