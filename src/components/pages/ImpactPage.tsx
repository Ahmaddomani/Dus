import React from 'react';
import { Heart, ChevronRight } from 'lucide-react';

export const ImpactPage: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 py-24 space-y-24" dir="rtl">
    <div className="text-center mb-16 space-y-4">
      <h2 className="text-4xl font-bold text-stone-900">الأثر والإنجازات</h2>
      <p className="text-stone-500">قصص نجاح تعكس ثمرة عطائكم ودعمكم المستمر.</p>
    </div>

    <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {[
        { 
          title: 'قصة نجاح: من العوز إلى التمكين', 
          desc: 'بفضل مشروع "إعمار وطن"، استطاعت عائلة أم أحمد العودة لمنزلها المرمم وبدء مشروعها الصغير.',
          img: 'https://picsum.photos/seed/success1/800/600'
        },
        { 
          title: 'أثر مستدام: بئر الأمل', 
          desc: 'أكثر من 500 عائلة في قرية نائية حصلت على مياه نظيفة لأول مرة منذ سنوات.',
          img: 'https://picsum.photos/seed/success2/800/600'
        }
      ].map((story, i) => (
        <div key={i} className="bg-white rounded-[2.5rem] overflow-hidden border border-stone-100 shadow-lg flex flex-col md:flex-row">
          <div className="md:w-1/2 h-64 md:h-auto">
            <img src={story.img} alt={story.title} className="w-full h-full object-cover" />
          </div>
          <div className="p-8 md:w-1/2 space-y-4 flex flex-col justify-center">
            <h3 className="text-xl font-bold text-stone-900">{story.title}</h3>
            <p className="text-sm text-stone-600 leading-relaxed">{story.desc}</p>
            <button className="text-emerald-600 font-bold text-sm flex items-center gap-2">اقرأ القصة كاملة <ChevronRight size={16} className="rotate-180" /></button>
          </div>
        </div>
      ))}
    </section>

    <section className="space-y-12">
      <h3 className="text-2xl font-bold text-center">قالوا عنا</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { name: 'محمد العتيبي', role: 'متطوع', text: 'التطوع مع خارطة وطن غير نظرتي للحياة، شعور العطاء لا يوصف.' },
          { name: 'سارة الأحمد', role: 'متبرعة', text: 'الشفافية والتقارير الدورية تجعلني أثق تماماً في وصول تبرعاتي لمستحقيها.' },
          { name: 'أبو خالد', role: 'مستفيد', text: 'شكراً للجمعية على وقوفهم معنا في أصعب الظروف، جزاكم الله خيراً.' },
        ].map((t, i) => (
          <div key={i} className="bg-emerald-50 p-8 rounded-3xl relative">
            <div className="text-emerald-200 absolute top-4 right-4"><Heart size={40} fill="currentColor" /></div>
            <p className="text-stone-700 italic mb-6 relative z-10">"{t.text}"</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-200 rounded-full"></div>
              <div>
                <p className="font-bold text-sm">{t.name}</p>
                <p className="text-[10px] text-emerald-600">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);
