import React from "react";
import { motion } from "motion/react";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { Page } from "../../types";
import { STATS, PROJECTS } from "../../constants";

interface HomePageProps {
  onNavigate: (p: Page) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => (
  <div className="space-y-24 pb-24">
    {/* Hero Section */}
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/charity/1920/1080"
          alt="Hero"
          className="w-full h-full object-cover brightness-50"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <div className="relative z-10 text-center text-white px-4 max-w-4xl">
        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
        >
          نرسم خارطة الأمل <br />{" "}
          <span className="text-emerald-400">لبناء وطن أجمل</span>
        </motion.h2>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl mb-10 opacity-90 font-light"
        >
          نحن في جمعية خارطة وطن نؤمن بأن كل جهد صغير يصنع فرقاً كبيراً. انضم
          إلينا في رحلة العطاء.
        </motion.p>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <button
            onClick={() => onNavigate("donate")}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-emerald-900/20 transition-all transform hover:scale-105"
          >
            تبرع الآن
          </button>
          <button
            onClick={() => onNavigate("volunteer")}
            className="bg-white hover:bg-stone-100 text-stone-900 px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105"
          >
            انضم كمتطوع
          </button>
          <button
            onClick={() => onNavigate("about")}
            className="bg-transparent border-2 border-white/30 hover:border-white text-white px-8 py-4 rounded-full font-bold text-lg transition-all"
          >
            تعرف علينا
          </button>
        </motion.div>
      </div>
    </section>

    {/* Stats Section */}
    <section className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {STATS.map((stat, idx) => (
          <motion.div
            key={idx}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm text-center space-y-4"
          >
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
              <stat.icon size={32} />
            </div>
            <h3 className="text-4xl font-black text-stone-900">{stat.value}</h3>
            <p className="text-stone-500 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Featured Projects */}
    <section className="max-w-7xl mx-auto px-4">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl font-bold text-stone-900 mb-2">
            مشاريعنا الحالية
          </h2>
          <p className="text-stone-500">
            نعمل جاهدين لتغطية كافة احتياجات المجتمع.
          </p>
        </div>
        <button
          onClick={() => onNavigate("projects")}
          className="text-emerald-600 font-bold flex items-center gap-2 hover:gap-3 transition-all"
        >
          عرض الكل <ChevronRight size={20} className="rotate-180" />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PROJECTS.map((project) => (
          <div key={project.id} className="group cursor-pointer">
            <div className="relative h-64 rounded-3xl overflow-hidden mb-6 shadow-lg">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <button className="bg-white text-stone-900 px-6 py-2 rounded-full text-sm font-bold">
                  تفاصيل المشروع
                </button>
              </div>
            </div>
            <h3 className="text-xl font-bold text-stone-900 mb-2">
              {project.title}
            </h3>
            <p className="text-stone-500 text-sm line-clamp-2">
              {project.desc}
            </p>
          </div>
        ))}
      </div>
    </section>

    {/* Verification CTA */}
    <section className="max-w-7xl mx-auto px-4">
      <div className="bg-stone-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/20 blur-[100px] rounded-full"></div>
        <div className="relative z-10 space-y-8">
          <ShieldCheck size={64} className="text-emerald-500 mx-auto" />
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            هل لديك شهادة من الجمعية؟
          </h2>
          <p className="text-stone-400 max-w-2xl mx-auto text-lg">
            نظامنا يتيح لك وللجهات المعنية التحقق من صحة الشهادات الصادرة عن
            جمعية خارطة وطن بكل سهولة وأمان.
          </p>
          <button
            onClick={() => onNavigate("verify")}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl shadow-emerald-900/40 transition-all"
          >
            تحقق من شهادتك الآن
          </button>
        </div>
      </div>
    </section>
  </div>
);
