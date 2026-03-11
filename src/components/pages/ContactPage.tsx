import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

export const ContactPage: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 py-24" dir="rtl">
    <div className="text-center mb-16 space-y-4">
      <h2 className="text-4xl font-bold text-stone-900">تواصل معنا</h2>
      <p className="text-stone-500">نحن هنا للإجابة على استفساراتكم واقتراحاتكم.</p>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
      <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-[2.5rem] border border-stone-100 shadow-xl">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-stone-700">الاسم</label>
            <input type="text" className="w-full bg-stone-50 border-stone-100 rounded-xl p-3 focus:ring-emerald-500" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-stone-700">البريد الإلكتروني</label>
            <input type="email" className="w-full bg-stone-50 border-stone-100 rounded-xl p-3 focus:ring-emerald-500" />
          </div>
          <div className="md:col-span-2 space-y-2">
            <label className="text-sm font-bold text-stone-700">الموضوع</label>
            <input type="text" className="w-full bg-stone-50 border-stone-100 rounded-xl p-3 focus:ring-emerald-500" />
          </div>
          <div className="md:col-span-2 space-y-2">
            <label className="text-sm font-bold text-stone-700">الرسالة</label>
            <textarea className="w-full bg-stone-50 border-stone-100 rounded-xl p-3 h-40 focus:ring-emerald-500"></textarea>
          </div>
          <button className="md:col-span-2 bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-colors">إرسال الرسالة</button>
        </form>
      </div>
      <div className="space-y-8">
        <div className="bg-emerald-600 text-white p-8 rounded-[2.5rem] shadow-xl space-y-8">
          <h3 className="text-xl font-bold">معلومات الاتصال</h3>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <MapPin className="shrink-0 mt-1" />
              <div>
                <p className="font-bold">العنوان</p>
                <p className="text-sm opacity-80">الرياض، حي المروج، طريق الملك فهد</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="shrink-0 mt-1" />
              <div>
                <p className="font-bold">الهاتف</p>
                <p className="text-sm opacity-80">+966 500 000 000</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="shrink-0 mt-1" />
              <div>
                <p className="font-bold">البريد الإلكتروني</p>
                <p className="text-sm opacity-80">info@khartatwatan.org</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] border border-stone-100 shadow-lg">
          <h3 className="text-lg font-bold mb-4">ساعات العمل</h3>
          <p className="text-sm text-stone-500">الأحد - الخميس: 9:00 ص - 5:00 م</p>
          <p className="text-sm text-stone-500">الجمعة - السبت: مغلق</p>
        </div>
      </div>
    </div>
  </div>
);
