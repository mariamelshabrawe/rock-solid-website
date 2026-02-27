import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // Update document direction and lang attribute
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

// Translations
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.services': 'Services',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',

    // Homepage
    'hero.title1': 'Building Excellence',
    'hero.title2': 'For Qatar\'s Future',
    'hero.subtitle': 'Leading construction and trading company delivering world-class projects with precision and integrity.',
    'hero.getStarted': 'Get Started',
    'hero.viewProjects': 'View Projects',

    'intro.title': 'Qatar\'s Trusted Construction Partner',
    'intro.text1': 'Rock Solid Construction & Trading has been at the forefront of Qatar\'s construction industry for over a decade, delivering exceptional projects that shape the nation\'s landscape.',
    'intro.text2': 'Our commitment to excellence, combined with cutting-edge technology and skilled professionals, ensures every project exceeds expectations and stands the test of time.',
    'intro.learnMore': 'Learn More About Us',

    'services.title': 'Our Services',
    'services.subtitle': 'Comprehensive construction and trading solutions tailored to your needs',
    'services.construction': 'General Construction',
    'services.construction.desc': 'Complete construction solutions for residential, commercial, and industrial projects.',
    'services.projectManagement': 'Project Management',
    'services.projectManagement.desc': 'Expert project management ensuring timely delivery and quality standards.',
    'services.materials': 'Building Materials',
    'services.materials.desc': 'Premium quality construction materials sourced from trusted suppliers.',
    'services.learnMore': 'Learn More',

    'projects.title': 'Featured Projects',
    'projects.subtitle': 'Showcasing our commitment to excellence and innovation',
    'projects.viewProject': 'View Project',
    'projects.viewAll': 'View All Projects',
    'projects.commercial': 'Al Wakrah Commercial Complex',
    'projects.commercial.cat': 'Commercial',
    'projects.villa': 'Luxury Villa Development',
    'projects.villa.cat': 'Residential',
    'projects.warehouse': 'Industrial Warehouse',
    'projects.warehouse.cat': 'Industrial',

    'stats.experience': 'Years of Experience',
    'stats.projects': 'Projects Completed',
    'stats.clients': 'Satisfied Clients',
    'stats.awards': 'Awards Won',

    'cta.title': 'Ready to Start Your Project?',
    'cta.subtitle': 'Let\'s build something extraordinary together. Contact us today to discuss your construction needs.',
    'cta.button': 'Contact Us Now',

    // Footer
    'footer.tagline': 'Building Qatar\'s future with excellence, integrity, and innovation since 2010.',
    'footer.quickLinks': 'Quick Links',
    'footer.services': 'Our Services',
    'footer.service1': 'General Construction',
    'footer.service2': 'Project Management',
    'footer.service3': 'Building Materials',
    'footer.service4': 'Civil Engineering',
    'footer.service5': 'MEP Services',
    'footer.contact': 'Contact Us',
    'footer.copyright': 'Rock Solid Construction & Trading. All rights reserved.',

    // About Page
    'about.hero.title': 'About Us',
    'about.hero.subtitle': 'Building Qatar\'s future with excellence and integrity',
    'about.story.title': 'Our Story',
    'about.story.text1': 'Founded in 2010, Rock Solid Construction & Trading emerged with a vision to transform Qatar\'s construction landscape. What began as a small team of dedicated professionals has grown into one of the nation\'s most trusted construction companies.',
    'about.story.text2': 'Over the years, we\'ve successfully completed over 350 projects, ranging from luxury residential developments to large-scale commercial complexes and industrial facilities. Our commitment to quality, safety, and innovation has earned us the trust of clients across Qatar.',
    'about.story.text3': 'Today, we stand as a testament to what dedication, expertise, and integrity can achieve. Every project we undertake reflects our passion for building structures that not only meet specifications but exceed expectations.',
    'about.mission.title': 'Our Mission',
    'about.mission.text': 'To deliver world-class construction and trading solutions that exceed client expectations, while maintaining the highest standards of safety, quality, and sustainability. We are committed to building lasting relationships and contributing to Qatar\'s development vision.',
    'about.vision.title': 'Our Vision',
    'about.vision.text': 'To be the leading construction and trading company in Qatar, recognized for innovation, excellence, and integrity. We envision a future where every project we complete stands as a landmark of quality and a testament to our unwavering commitment to excellence.',
    'about.values.title': 'Our Core Values',
    'about.values.subtitle': 'The principles that guide everything we do',
    'about.values.excellence': 'Excellence',
    'about.values.excellence.desc': 'Commitment to the highest standards in every project',
    'about.values.integrity': 'Integrity',
    'about.values.integrity.desc': 'Ethical practices and transparent business operations',
    'about.values.innovation': 'Innovation',
    'about.values.innovation.desc': 'Embracing cutting-edge technology and methods',
    'about.values.safety': 'Safety',
    'about.values.safety.desc': 'Prioritizing the well-being of our team and clients',
    'about.journey.title': 'Our Journey',
    'about.journey.subtitle': 'Milestones that shaped our success story',
    'about.team.title': 'Our Team',
    'about.team.text': 'Rock Solid is powered by a team of over 200 dedicated professionals, including experienced engineers, skilled craftsmen, and innovative designers. Together, we bring decades of combined expertise to every project.',

    // Services Page
    'services.hero.title': 'Our Services',
    'services.hero.subtitle': 'Comprehensive construction and trading solutions',
    'services.general_construction.title': 'General Construction',
    'services.general_construction.description': 'We provide complete construction services for residential, commercial, and industrial projects. Our experienced team handles everything from initial planning to final handover with precision and excellence.',
    'services.general_construction.features.residential': 'Residential Building Construction',
    'services.general_construction.features.commercial': 'Commercial and Office Buildings',
    'services.general_construction.features.industrial': 'Industrial Facilities',
    'services.general_construction.features.renovation': 'Renovation and Extension Works',
    'services.general_construction.features.repairs': 'Structural Repairs and Restoration',
    
    'services.project_management.title': 'Project Management',
    'services.project_management.description': 'Our expert project managers ensure your construction project is delivered on time, within budget, and to the highest quality standards. We handle every aspect of project coordination and execution.',
    'services.project_management.features.planning': 'Comprehensive Project Planning',
    'services.project_management.features.budget': 'Budget Control and Cost Management',
    'services.project_management.features.quality': 'Quality Assurance and Control',
    'services.project_management.features.risk': 'Risk Management and Mitigation',
    'services.project_management.features.stakeholders': 'Stakeholder Communication Management',
    
    'services.building_materials_trading.title': 'Building Materials Trading',
    'services.building_materials_trading.description': 'We supply premium quality construction materials from trusted international suppliers, ensuring durability and reliability for your projects. Our extensive inventory meets all construction needs.',
    'services.building_materials_trading.features.cement': 'Cement, Concrete, and Aggregates',
    'services.building_materials_trading.features.steel': 'Steel and Reinforcement Materials',
    'services.building_materials_trading.features.finishing': 'Finishing Materials and Fixtures',
    'services.building_materials_trading.features.electrical': 'Electrical and Mechanical Supplies',
    'services.building_materials_trading.features.safety': 'Safety Equipment and Tools',
    
    'services.civil_engineering.title': 'Civil Engineering',
    'services.civil_engineering.description': 'Advanced civil engineering solutions including infrastructure development, road construction, and site preparation services. Our engineers deliver innovative and sustainable solutions.',
    'services.civil_engineering.features.structural': 'Structural Design and Analysis',
    'services.civil_engineering.features.site': 'Site Development and Preparation',
    'services.civil_engineering.features.infrastructure': 'Infrastructure Development',
    'services.civil_engineering.features.soil': 'Soil Testing and Foundation Works',
    'services.civil_engineering.features.drainage': 'Drainage and Water Management Systems',
    
    'services.mep_services.title': 'MEP Services',
    'services.mep_services.description': 'Complete mechanical, electrical, and plumbing services designed to meet the highest industry standards and regulations. We ensure seamless integration of all building systems.',
    'services.mep_services.features.hvac': 'HVAC System Installation and Maintenance',
    'services.mep_services.features.electrical': 'Electrical Systems and Power Distribution',
    'services.mep_services.features.plumbing': 'Plumbing and Sanitary Systems',
    'services.mep_services.features.fire': 'Fire Fighting and Safety Systems',
    'services.mep_services.features.smart': 'Smart Building Automation',
    
    'services.maintenance_services.title': 'Maintenance Services',
    'services.maintenance_services.description': 'Comprehensive maintenance and facility management services to keep your buildings in optimal condition. We provide proactive and responsive maintenance solutions.',
    'services.maintenance_services.features.regular': 'Regular Maintenance Programs',
    'services.maintenance_services.features.emergency': 'Emergency Repair Services',
    'services.maintenance_services.features.facility': 'Facility Management',
    'services.maintenance_services.features.inspection': 'Building Inspection and Assessment',
    'services.maintenance_services.features.preventive': 'Preventive Maintenance Planning',
    
    'process.consultation.title': 'Consultation',
    'process.consultation.description': 'Initial meeting to understand your vision, requirements, and project scope.',
    'process.planning_design.title': 'Planning & Design',
    'process.planning_design.description': 'Detailed planning, design development, and cost estimation.',
    'process.approval_permits.title': 'Approval & Permits',
    'process.approval_permits.description': 'Securing necessary approvals and permits from relevant authorities.',
    'process.execution.title': 'Execution',
    'process.execution.description': 'Professional execution with quality control and regular progress updates.',
    'process.delivery.title': 'Delivery',
    'process.delivery.description': 'Final inspection, handover, and post-completion support.',

    // Projects Page
    'projects.hero.title': 'Our Projects',
    'projects.hero.subtitle': 'A portfolio of excellence across Qatar',
    'projects.filter.all': 'All Projects',
    'projects.filter.commercial': 'Commercial',
    'projects.filter.residential': 'Residential',
    'projects.filter.industrial': 'Industrial',

    // Contact Page
    'contact.hero.title': 'Contact Us',
    'contact.hero.subtitle': 'Get in touch with our team',
    'contact.form.title': 'Send Us a Message',
    'contact.form.name': 'Full Name',
    'contact.form.email': 'Email Address',
    'contact.form.phone': 'Phone Number',
    'contact.form.subject': 'Subject',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send Message',
    'contact.form.address': 'Office Address',
    'contact.form.clientcompany': 'Company Name',
    'contact.hero.texttitle': 'Lets discuss your construction project and bring your vision to life',
    'contact.info.title': 'Contact Information',
    'contact.info.address': 'Al Kharaitiyat, Qatar',
    'contact.info.phone': '+974 1234 5678',
    'contact.info.email': 'info@rocksolid.qa',
    'contact.info.visit': 'Visit Our Office',
    'contact.info.team': 'Our team of experts is standing by to turn your vision into reality. Contact us today for a free consultation',
    'contact.hours.title': 'Business Hours',
    'contact.hours.weekday': 'Sunday - Thursday: 8:00 AM - 6:00 PM',
    'contact.hours.weekend': 'Saturday: 9:00 AM - 1:00 PM',
    'contact.hours.closed': 'Friday: Closed',
    'contact.info.ready': '? Ready to Build Your Dream Project ',

  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.services': 'خدماتنا',
    'nav.projects': 'المشاريع',
    'nav.contact': 'اتصل بنا',

    // Homepage
    'hero.title1': 'نبني التميز',
    'hero.title2': 'لمستقبل قطر',
    'hero.subtitle': 'شركة رائدة في مجال البناء والتجارة تقدم مشاريع عالمية المستوى بدقة ونزاهة.',
    'hero.getStarted': 'ابدأ الآن',
    'hero.viewProjects': 'عرض المشاريع',

    'intro.title': 'شريك البناء الموثوق في قطر',
    'intro.text1': 'كانت شركة روك سوليد للإنشاءات والتجارة في طليعة قطاع البناء في قطر لأكثر من عقد من الزمان، حيث قدمت مشاريع استثنائية تشكل المشهد الوطني.',
    'intro.text2': 'إن التزامنا بالتميز، جنبًا إلى جنب مع التكنولوجيا المتطورة والمهنيين المهرة، يضمن أن كل مشروع يتجاوز التوقعات ويصمد أمام اختبار الزمن.',
    'intro.learnMore': 'تعرف على المزيد عنا',

    'services.title': 'خدماتنا',
    'services.subtitle': 'حلول بناء وتجارة شاملة مصممة خصيصاً لاحتياجاتك',
    'services.construction': 'البناء العام',
    'services.construction.desc': 'حلول بناء كاملة للمشاريع السكنية والتجارية والصناعية.',
    'services.projectManagement': 'إدارة المشاريع',
    'services.projectManagement.desc': 'إدارة مشاريع خبيرة تضمن التسليم في الوقت المحدد ومعايير الجودة.',
    'services.materials': 'مواد البناء',
    'services.materials.desc': 'مواد بناء عالية الجودة من موردين موثوقين.',
    'services.learnMore': 'اعرف المزيد',

    'projects.title': 'المشاريع المميزة',
    'projects.subtitle': 'عرض التزامنا بالتميز والابتكار',
    'projects.viewProject': 'عرض المشروع',
    'projects.viewAll': 'عرض جميع المشاريع',
    'projects.commercial': 'مجمع الوكرة التجاري',
    'projects.commercial.cat': 'تجاري',
    'projects.villa': 'مشروع فلل فاخرة',
    'projects.villa.cat': 'سكني',
    'projects.warehouse': 'مستودع صناعي',
    'projects.warehouse.cat': 'صناعي',

    'stats.experience': 'سنوات من الخبرة',
    'stats.projects': 'مشروع منجز',
    'stats.clients': 'عميل راضٍ',
    'stats.awards': 'جائزة',

    'cta.title': 'هل أنت مستعد لبدء مشروعك؟',
    'cta.subtitle': 'لنبني شيئًا استثنائيًا معًا. اتصل بنا اليوم لمناقشة احتياجات البناء الخاصة بك.',
    'cta.button': 'اتصل بنا الآن',

    // Footer
    'footer.tagline': 'بناء مستقبل قطر بالتميز والنزاهة والابتكار منذ عام 2010.',
    'footer.quickLinks': 'روابط سريعة',
    'footer.services': 'خدماتنا',
    'footer.service1': 'البناء العام',
    'footer.service2': 'إدارة المشاريع',
    'footer.service3': 'مواد البناء',
    'footer.service4': 'الهندسة المدنية',
    'footer.service5': 'خدمات MEP',
    'footer.contact': 'اتصل بنا',
    'footer.copyright': 'روك سوليد للإنشاءات والتجارة. جميع الحقوق محفوظة.',

    // About Page
    'about.hero.title': 'من نحن',
    'about.hero.subtitle': 'بناء مستقبل قطر بالتميز والنزاهة',
    'about.story.title': 'قصتنا',
    'about.story.text1': 'تأسست شركة روك سوليد للإنشاءات والتجارة في عام 2010 برؤية لتحويل مشهد البناء في قطر. بدأنا كفريق صغير من المحترفين المتفانين ونمونا لنصبح واحدة من أكثر شركات البناء موثوقية في البلاد.',
    'about.story.text2': 'على مر السنين، أكملنا بنجاح أكثر من 350 مشروعًا، بدءًا من التطويرات السكنية الفاخرة إلى المجمعات التجارية واسعة النطاق والمنشآت الصناعية. لقد كسبنا التزامنا بالجودة والسلامة والابتكار ثقة العملاء في جميع أنحاء قطر.',
    'about.story.text3': 'اليوم، نقف شاهداً على ما يمكن أن يحققه التفاني والخبرة والنزاهة. كل مشروع نقوم به يعكس شغفنا ببناء هياكل لا تلبي المواصفات فحسب، بل تتجاوز التوقعات.',
    'about.mission.title': 'مهمتنا',
    'about.mission.text': 'تقديم حلول بناء وتجارة عالمية المستوى تتجاوز توقعات العملاء، مع الحفاظ على أعلى معايير السلامة والجودة والاستدامة. نحن ملتزمون ببناء علاقات دائمة والمساهمة في رؤية تطوير قطر.',
    'about.vision.title': 'رؤيتنا',
    'about.vision.text': 'أن نكون شركة البناء والتجارة الرائدة في قطر، معترف بها للابتكار والتميز والنزاهة. نتصور مستقبلاً يقف فيه كل مشروع نكمله كمعلم للجودة وشهادة على التزامنا الثابت بالتميز.',
    'about.values.title': 'قيمنا الأساسية',
    'about.values.subtitle': 'المبادئ التي توجه كل ما نقوم به',
    'about.values.excellence': 'التميز',
    'about.values.excellence.desc': 'الالتزام بأعلى المعايير في كل مشروع',
    'about.values.integrity': 'النزاهة',
    'about.values.integrity.desc': 'ممارسات أخلاقية وعمليات تجارية شفافة',
    'about.values.innovation': 'الابتكار',
    'about.values.innovation.desc': 'تبني التكنولوجيا والأساليب المتطورة',
    'about.values.safety': 'السلامة',
    'about.values.safety.desc': 'إعطاء الأولوية لرفاهية فريقنا وعملائنا',
    'about.journey.title': 'رحلتنا',
    'about.journey.subtitle': 'المعالم التي شكلت قصة نجاحنا',
    'about.team.title': 'فريقنا',
    'about.team.text': 'تعمل روك سوليد بفريق من أكثر من 200 محترف متفان، بما في ذلك مهندسون ذوو خبرة، وحرفيون ماهرون، ومصممون مبتكرون. معًا، نجلب عقودًا من الخبرة المشتركة لكل مشروع.',

    // Services Page
    'services.hero.title': 'خدماتنا',
    'services.hero.subtitle': 'حلول شاملة للبناء والتجارة',
    'services.general_construction.title': 'البناء العام',
    'services.general_construction.description': 'نقدم خدمات إنشائية كاملة للمشاريع السكنية والتجارية والصناعية. يتعامل فريقنا ذو الخبرة مع كل شيء من التخطيط الأولي إلى التسليم النهائي بدقة وتميز.',
    'services.general_construction.features.residential': 'بناء المباني السكنية',
    'services.general_construction.features.commercial': 'المباني التجارية والمكتبية',
    'services.general_construction.features.industrial': 'المنشآت الصناعية',
    'services.general_construction.features.renovation': 'أعمال التجديد والتوسعة',
    'services.general_construction.features.repairs': 'الإصلاحات الهيكلية والترميم',
    
    'services.project_management.title': 'إدارة المشاريع',
    'services.project_management.description': 'يضمن مديرو مشاريعنا الخبراء تسليم مشروع البناء الخاص بك في الوقت المحدد، في حدود الميزانية، وبأعلى معايير الجودة. نحن نتعامل مع كل جانب من جوانب تنسيق وتنفيذ المشروع.',
    'services.project_management.features.planning': 'تخطيط المشاريع الشامل',
    'services.project_management.features.budget': 'مراقبة الميزانية وإدارة التكاليف',
    'services.project_management.features.quality': 'ضمان ومراقبة الجودة',
    'services.project_management.features.risk': 'إدارة وتخفيف المخاطر',
    'services.project_management.features.stakeholders': 'إدارة اتصالات أصحاب المصلحة',
    
    'services.building_materials_trading.title': 'تجارة مواد البناء',
    'services.building_materials_trading.description': 'نوفر مواد بناء عالية الجودة من موردين دوليين موثوقين، مما يضمن المتانة والموثوقية لمشاريعك. يلبي مخزوننا الواسع جميع احتياجات البناء.',
    'services.building_materials_trading.features.cement': 'الأسمنت والخرسانة والركام',
    'services.building_materials_trading.features.steel': 'الفولاذ ومواد التسليح',
    'services.building_materials_trading.features.finishing': 'مواد التشطيب والتركيبات',
    'services.building_materials_trading.features.electrical': 'الإمدادات الكهربائية والميكانيكية',
    'services.building_materials_trading.features.safety': 'معدات وأدوات السلامة',
    
    'services.civil_engineering.title': 'الهندسة المدنية',
    'services.civil_engineering.description': 'حلول هندسية مدنية متقدمة بما في ذلك تطوير البنية التحتية، وبناء الطرق، وخدمات إعداد المواقع. يقدم مهندسونا حلولاً مبتكرة ومستدامة.',
    'services.civil_engineering.features.structural': 'التصميم والتحليل الإنشائي',
    'services.civil_engineering.features.site': 'تطوير وإعداد الموقع',
    'services.civil_engineering.features.infrastructure': 'تطوير البنية التحتية',
    'services.civil_engineering.features.soil': 'اختبار التربة وأعمال الأساسات',
    'services.civil_engineering.features.drainage': 'أنظمة الصرف وإدارة المياه',
    
    'services.mep_services.title': 'خدمات MEP',
    'services.mep_services.description': 'خدمات ميكانيكية وكهربائية وسباكة كاملة مصممة لتلبية أعلى معايير ولوائح الصناعة. نضمن التكامل السلس لجميع أنظمة البناء.',
    'services.mep_services.features.hvac': 'تركيب وصيانة أنظمة التكييف',
    'services.mep_services.features.electrical': 'الأنظمة الكهربائية وتوزيع الطاقة',
    'services.mep_services.features.plumbing': 'أنظمة السباكة والصرف الصحي',
    'services.mep_services.features.fire': 'أنظمة مكافحة الحرائق والسلامة',
    'services.mep_services.features.smart': 'أتمتة المباني الذكية',
    
    'services.maintenance_services.title': 'خدمات الصيانة',
    'services.maintenance_services.description': 'خدمات صيانة وإدارة المرافق الشاملة للحفاظ على مبانيك في حالة مثلى. نوفر حلول صيانة استباقية ومستجيبة.',
    'services.maintenance_services.features.regular': 'برامج الصيانة الدورية',
    'services.maintenance_services.features.emergency': 'خدمات الإصلاح الطارئة',
    'services.maintenance_services.features.facility': 'إدارة المرافق',
    'services.maintenance_services.features.inspection': 'فحص وتقييم المباني',
    'services.maintenance_services.features.preventive': 'تخطيط الصيانة الوقائية',
    
    'process.consultation.title': 'الاستشارة',
    'process.consultation.description': 'اجتماع أولي لفهم رؤيتك ومتطلباتك ونطاق المشروع.',
    'process.planning_design.title': 'التخطيط والتصميم',
    'process.planning_design.description': 'تخطيط مفصل، وتطوير التصميم، وتقدير التكلفة.',
    'process.approval_permits.title': 'الموافقة والتصاريح',
    'process.approval_permits.description': 'تأمين الموافقات والتصاريح اللازمة من السلطات المعنية.',
    'process.execution.title': 'التنفيذ',
    'process.execution.description': 'تنفيذ احترافي مع مراقبة الجودة وتحديثات التقدم المنتظمة.',
    'process.delivery.title': 'التسليم',
    'process.delivery.description': 'الفحص النهائي والتسليم والدعم بعد الإنجاز.',

    // Projects Page
    'projects.hero.title': 'مشاريعنا',
    'projects.hero.subtitle': 'محفظة من التميز في جميع أنحاء قطر',
    'projects.filter.all': 'جميع المشاريع',
    'projects.filter.commercial': 'تجاري',
    'projects.filter.residential': 'سكني',
    'projects.filter.industrial': 'صناعي',

    // Contact Page
    'contact.hero.title': 'اتصل بنا',
    'contact.hero.subtitle': 'تواصل مع فريقنا',
    'contact.form.title': 'أرسل لنا رسالة',
    'contact.form.name': 'الاسم الكامل',
    'contact.form.email': 'البريد الإلكتروني',
    'contact.form.phone': 'رقم الهاتف',
    'contact.form.subject': 'إختر الخدمة',
    'contact.form.message': 'الرسالة',
    'contact.form.submit': 'إرسال الرسالة',
    'contact.form.address': 'عنوان المكتب',
    'contact.form.clientcompany': 'إسم شركتك',
    'contact.hero.texttitle': 'دعونا نناقش مشروعك ونحول رؤيتك إلى واقع ملموس',
    'contact.info.title': 'معلومات الاتصال',
    'contact.info.address': 'الخريطيات، قطر',
    'contact.info.phone': '٥٦٧٨ ١٢٣٤ ٩٧٤+',
    'contact.info.email': 'info@rocksolid.qa',
    'contact.info.visit': 'تفضل بزيارة مكتبنا',
    'contact.info.ready': ' جاهز لبناء مشروع أحلامك ؟',
    'contact.info.team': 'فريقنا من الخبراء على أتم الاستعداد لتحويل رؤيتك إلى واقع ملموس. تواصل معنا اليوم للحصول على استشارة ',
    'contact.hours.title': 'ساعات العمل',
    'contact.hours.weekday': 'الأحد - الخميس: 8:00 صباحًا - 6:00 مساءً',
    'contact.hours.weekend': 'السبت: 9:00 صباحًا - 1:00 مساءً',
    'contact.hours.closed': 'الجمعة: مغلق',
  },
};
