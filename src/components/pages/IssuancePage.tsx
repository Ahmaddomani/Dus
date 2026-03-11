import React from 'react';
import { CheckCircle } from 'lucide-react';

export const IssuancePage: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 py-24" dir="rtl">
    <div className="text-center mb-16 space-y-4">
      <h2 className="text-4xl font-bold text-stone-900">خدمة إصدار الشهادات</h2>
      <p className="text-stone-500">نوثق إنجازاتكم ونمنحكم شهادات معتمدة إلكترونياً.</p>
    </div>
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { t: 'شهادات التطوع', d: 'للمتطوعين المشاركين في مشاريعنا الميدانية والتقنية.' },
          { t: 'شهادات التدريب', d: 'للمستفيدين من الدورات التدريبية والورش المهنية.' },
          { t: 'شهادات الشكر', d: 'للشركاء والداعمين والمساهمين في نجاح الجمعية.' },
        ].map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm text-center">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={24} />
            </div>
            <h4 className="font-bold mb-2">{item.t}</h4>
            <p className="text-xs text-stone-500">{item.d}</p>
          </div>
        ))}
      </div>
      <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-stone-100 shadow-xl">
        <h3 className="text-2xl font-bold mb-8">خطوات الحصول على الشهادة</h3>
        <div className="space-y-8">
          {[
            'التسجيل في البرنامج أو المشروع المعني.',
            'إتمام الساعات المطلوبة أو متطلبات البرنامج.',
            'تقديم طلب إصدار الشهادة عبر النموذج أدناه.',
            'مراجعة الطلب من قبل الإدارة المختصة.',
            'إصدار الشهادة وإرسالها لبريدك الإلكتروني مع إمكانية التحقق منها.'
          ].map((step, i) => (
            <div key={i} className="flex gap-6 items-start">
              <div className="w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center shrink-0 font-bold text-sm">
                {i + 1}
              </div>
              <p className="text-stone-700 font-medium">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);
