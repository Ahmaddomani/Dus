import React from 'react';

export const NewsPage: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 py-24" dir="rtl">
    <div className="text-center mb-16 space-y-4">
      <h2 className="text-4xl font-bold text-stone-900">الأخبار والفعاليات</h2>
      <p className="text-stone-500">تابع آخر أنشطة الجمعية وفعالياتها الميدانية.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        { t: 'إطلاق حملة شتاء دافئ 2024', d: 'بدأت الجمعية اليوم توزيع الكسوة الشتوية على الأسر المتعففة في المناطق الجبلية.', date: '11 مارس 2024', img: 'https://picsum.photos/seed/news1/800/600' },
        { t: 'توقيع اتفاقية شراكة مع بنك التنمية', d: 'تهدف الاتفاقية لتمويل المشاريع الصغيرة للمستفيدين من برامج الجمعية.', date: '09 مارس 2024', img: 'https://picsum.photos/seed/news2/800/600' },
        { t: 'ورشة عمل لتدريب المتطوعين الجدد', d: 'أكثر من 100 متطوع شاركوا في ورشة العمل التحضيرية لمشاريع رمضان.', date: '05 مارس 2024', img: 'https://picsum.photos/seed/news3/800/600' },
      ].map((n, i) => (
        <div key={i} className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
          <div className="h-56 overflow-hidden">
            <img src={n.img} alt={n.t} className="w-full h-full object-cover" />
          </div>
          <div className="p-6 space-y-3">
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">{n.date}</span>
            <h3 className="text-lg font-bold text-stone-900">{n.t}</h3>
            <p className="text-sm text-stone-500 line-clamp-2">{n.d}</p>
            <button className="text-emerald-600 text-sm font-bold pt-2">اقرأ المزيد</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);
