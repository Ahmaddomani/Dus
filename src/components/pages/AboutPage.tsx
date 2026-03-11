import React from 'react';
import { Heart } from 'lucide-react';

export const AboutPage: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 py-24 space-y-24" dir="rtl">
    <section className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
      <div className="space-y-8">
        <h2 className="text-4xl font-bold text-stone-900">قصة التأسيس</h2>
        <p className="text-stone-600 leading-relaxed text-lg">
          تأسست جمعية خارطة وطن برؤية طموحة تهدف إلى سد الفجوات التنموية في المجتمعات الأكثر احتياجاً. بدأنا كفريق صغير من المتطوعين المؤمنين بقوة التغيير، واليوم نحن مؤسسة رائدة تدير عشرات المشاريع المستدامة.
        </p>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 bg-white rounded-2xl border border-stone-100 shadow-sm">
            <h4 className="font-bold text-emerald-600 mb-2">رؤيتنا</h4>
            <p className="text-sm text-stone-500">أن نكون الخيار الأول للعمل التنموي المستدام في المنطقة.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl border border-stone-100 shadow-sm">
            <h4 className="font-bold text-emerald-600 mb-2">رسالتنا</h4>
            <p className="text-sm text-stone-500">تمكين المجتمعات من خلال مشاريع نوعية وأثر ملموس.</p>
          </div>
        </div>
      </div>
      <div className="relative">
        <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
          <img src="https://picsum.photos/seed/team/800/800" alt="Team" className="w-full h-full object-cover" />
        </div>
        <div className="absolute -bottom-8 -right-8 bg-emerald-600 text-white p-8 rounded-3xl shadow-xl hidden md:block">
          <p className="text-4xl font-black">10+</p>
          <p className="text-sm opacity-80">سنوات من العطاء</p>
        </div>
      </div>
    </section>

    <section className="space-y-12">
      <h2 className="text-3xl font-bold text-center">قيمنا الجوهرية</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          { t: 'الشفافية', d: 'نلتزم بأعلى معايير الإفصاح المالي والإداري.' },
          { t: 'الابتكار', d: 'نبحث دائماً عن حلول إبداعية للتحديات التنموية.' },
          { t: 'الاستدامة', d: 'نصمم مشاريعنا لتدوم وتنمو مع الزمن.' },
          { t: 'التكامل', d: 'نؤمن بقوة الشراكات والعمل الجماعي.' },
        ].map((v, i) => (
          <div key={i} className="text-center space-y-4 p-8 bg-white rounded-3xl border border-stone-100">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <Heart size={24} />
            </div>
            <h4 className="font-bold text-lg">{v.t}</h4>
            <p className="text-sm text-stone-500">{v.d}</p>
          </div>
        ))}
      </div>
    </section>
  </div>
);
