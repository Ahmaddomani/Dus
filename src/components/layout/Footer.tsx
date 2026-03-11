import React from 'react';
import { MapPin, Facebook, Twitter, Instagram, Phone, Mail, ChevronRight } from 'lucide-react';

export const Footer: React.FC = () => (
  <footer className="bg-stone-900 text-stone-300 py-16 px-4" dir="rtl">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
            <MapPin size={24} />
          </div>
          <h2 className="text-xl font-bold text-white">خارطة وطن</h2>
        </div>
        <p className="text-sm leading-relaxed opacity-80">
          جمعية خيرية تنموية تسعى لبناء مجتمع متكافل ومزدهر من خلال مشاريع مستدامة وأثر ملموس.
        </p>
        <div className="flex gap-4">
          <Facebook className="hover:text-emerald-500 cursor-pointer transition-colors" size={20} />
          <Twitter className="hover:text-emerald-500 cursor-pointer transition-colors" size={20} />
          <Instagram className="hover:text-emerald-500 cursor-pointer transition-colors" size={20} />
        </div>
      </div>
      
      <div>
        <h3 className="text-white font-bold mb-6">روابط سريعة</h3>
        <ul className="space-y-3 text-sm">
          <li className="hover:text-emerald-500 cursor-pointer">سياسة الخصوصية</li>
          <li className="hover:text-emerald-500 cursor-pointer">الشفافية المالية</li>
          <li className="hover:text-emerald-500 cursor-pointer">الأسئلة الشائعة</li>
          <li className="hover:text-emerald-500 cursor-pointer">شروط الاستخدام</li>
        </ul>
      </div>

      <div>
        <h3 className="text-white font-bold mb-6">تواصل معنا</h3>
        <ul className="space-y-4 text-sm">
          <li className="flex items-center gap-3">
            <Phone size={16} className="text-emerald-500" />
            <span>+966 500 000 000</span>
          </li>
          <li className="flex items-center gap-3">
            <Mail size={16} className="text-emerald-500" />
            <span>info@khartatwatan.org</span>
          </li>
          <li className="flex items-center gap-3">
            <MapPin size={16} className="text-emerald-500" />
            <span>الرياض، المملكة العربية السعودية</span>
          </li>
        </ul>
      </div>

      <div>
        <h3 className="text-white font-bold mb-6">النشرة البريدية</h3>
        <p className="text-xs mb-4 opacity-70">اشترك ليصلك جديد مشاريعنا وأخبارنا.</p>
        <div className="flex gap-2">
          <input 
            type="email" 
            placeholder="بريدك الإلكتروني" 
            className="bg-stone-800 border-none rounded-lg px-4 py-2 text-sm w-full focus:ring-2 focus:ring-emerald-500"
          />
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-stone-800 text-center text-xs opacity-50">
      © {new Date().getFullYear()} جمعية خارطة وطن. جميع الحقوق محفوظة.
    </div>
  </footer>
);
