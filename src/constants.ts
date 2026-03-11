import { Users, Briefcase, HandHeart } from 'lucide-react';

export const STATS = [
  { label: 'مستفيد', value: '50,000+', icon: Users },
  { label: 'مشروع منفذ', value: '120+', icon: Briefcase },
  { label: 'متطوع', value: '1,500+', icon: HandHeart },
];

export const PROJECTS = [
  { id: 1, title: 'سقيا الأمل', desc: 'توفير المياه الصالحة للشرب في المناطق النائية.', image: 'https://picsum.photos/seed/water/800/600' },
  { id: 2, title: 'بسمة طفل', desc: 'دعم التعليم والرعاية الصحية للأطفال الأيتام.', image: 'https://picsum.photos/seed/child/800/600' },
  { id: 3, title: 'إعمار وطن', desc: 'ترميم المنازل المتضررة للأسر المتعففة.', image: 'https://picsum.photos/seed/house/800/600' },
];

export const TRANSLATIONS = {
  home: 'الرئيسية',
  about: 'من نحن',
  projects: 'المشاريع',
  impact: 'الأثر',
  volunteer: 'التطوع',
  donate: 'التبرع',
  verify: 'التحقق',
  news: 'الأخبار',
  contact: 'تواصل معنا',
  heroTitle: 'نرسم خارطة الأمل لبناء وطن أجمل',
  heroDesc: 'نحن في جمعية خارطة وطن نؤمن بأن كل جهد صغير يصنع فرقاً كبيراً. انضم إلينا في رحلة العطاء.',
  donateNow: 'تبرع الآن',
  joinVolunteer: 'انضم كمتطوع',
  learnMore: 'تعرف علينا',
};
