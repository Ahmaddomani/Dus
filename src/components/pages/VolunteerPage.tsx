import React from "react";
import { CheckCircle } from "lucide-react";

export const VolunteerPage: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 py-24" dir="rtl">
    <div className="text-center mb-16 space-y-4">
      <h2 className="text-4xl font-bold text-stone-900">
        انضم لعائلة المتطوعين
      </h2>
      <p className="text-stone-500">ساهم بوقتك ومهاراتك في صنع التغيير.</p>
    </div>
    <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-stone-100 shadow-xl grid grid-cols-1 md:grid-cols-2 gap-12">
      <div className="space-y-8">
        <h3 className="text-2xl font-bold text-stone-900">لماذا تتطوع معنا؟</h3>
        <ul className="space-y-6">
          {[
            {
              t: "تطوير المهارات",
              d: "فرص حقيقية لاكتساب خبرات عملية في العمل الإنساني.",
            },
            {
              t: "الأثر المجتمعي",
              d: "رؤية نتائج جهدك مباشرة في حياة المستفيدين.",
            },
            {
              t: "شهادات معتمدة",
              d: "الحصول على شهادات تطوع موثقة بنظامنا الإلكتروني.",
            },
          ].map((item, i) => (
            <li key={i} className="flex gap-4">
              <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
                <CheckCircle size={20} />
              </div>
              <div>
                <h4 className="font-bold text-stone-800">{item.t}</h4>
                <p className="text-sm text-stone-500 leading-relaxed">
                  {item.d}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <form className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-stone-700 ل">
            الاسم الكامل
          </label>
          <input
            type="text"
            className="w-full bg-stone-50 border-stone-100 rounded-xl p-3 focus:ring-emerald-500"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-stone-700">
            البريد الإلكتروني
          </label>
          <input
            type="email"
            className="w-full bg-stone-50 border-stone-100 rounded-xl p-3 focus:ring-emerald-500"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-stone-700">
            مجال التطوع
          </label>
          <select className="w-full bg-stone-50 border-stone-100 rounded-xl p-3 focus:ring-emerald-500">
            <option>ميداني</option>
            <option>إداري</option>
            <option>تقني</option>
            <option>إعلامي</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-stone-700">
            لماذا تريد الانضمام؟
          </label>
          <textarea className="w-full bg-stone-50 border-stone-100 rounded-xl p-3 h-32 focus:ring-emerald-500"></textarea>
        </div>
        <button className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-colors">
          إرسال الطلب
        </button>
      </form>
    </div>
  </div>
);
