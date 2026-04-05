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
    'intro.text1': 'Since its establishment in 2011, Rock Solid Trading & Contracting has built a distinguished position in the contracting sector through integrity in business dealings, precision in executing works, and a strong commitment to delivering work within the agreed timelines.',
    'intro.text2': 'This success is supported by a team of skilled and specialized professionals across various fields of construction, which has helped the company build strong trust with its clients and secure numerous contracts with major contracting companies.',
    'intro.learnMore': 'Learn More About Us',

    'services.title': 'Our Services',
    'services.subtitle': 'Comprehensive construction and trading solutions tailored to your needs',
    'services.construction': 'Structural Construction Works',
    'services.construction.desc': '',
    'services.projectManagement': 'Stone Facade Works',
    'services.projectManagement.desc': 'Expert project management ensuring timely delivery and quality standards.',
    'services.materials': 'Electrical Works',
    'services.materials.desc': 'Premium quality construction materials sourced from trusted suppliers.',
    'services.tiling': 'Tiling Works',
    'services.gypsum': 'Gypsum & Decorative Works',
    'services.plumping': 'Plumbing & Drainage Works',
    'services.learnMore': 'Learn More',

    'projects.title': 'Featured Projects',
    'projects.subtitle': 'Showcasing our commitment to excellence and innovation',
    'projects.viewProject': '',
    'projects.viewAll': 'View All Projects',
    'projects.commercial': 'Bani-Hajer',
    'projects.commercial.cat': '',
    'projects.villa': 'Rodet Al-Hamama',
    'projects.villa.cat': '',
    'projects.warehouse': 'Workers Accommodation',
    'projects.warehouse.cat': '',

    'stats.experience': 'Years of Experience',
    'stats.projects': 'Projects Completed',
    'stats.clients': 'Satisfied Clients',
    'stats.awards': 'Awards Won',

    'cta.title': 'Ready to Start Your Project?',
    'cta.subtitle': 'Let\'s build something extraordinary together. Contact us today to discuss your construction needs.',
    'cta.button': 'Contact Us Now',

    // Footer
    'footer.tagline': 'Building Qatar\'s future with excellence, integrity, and innovation since 2011.',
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
    'about.story.text1': 'Rock Solid Trading & Contracting was established in 2011 and has since earned a strong reputation for excellence in the construction industry. The company has gained distinction among competitors through integrity in business dealings, strict commitment to project deadlines, and the availability of a skilled and specialized workforce ready to work across various disciplines.',
    'about.story.text2': 'This dedication has allowed Rock Solid to build strong trust with its clients and establish numerous contracts with major construction companies.',
    'about.story.text3': 'Since its establishment, the company has specialized in a wide range of contracting services, including reinforced concrete structures for residential buildings, finishing works, electrical works, plumbing works, and many other services related to the construction sector',
    'about.mission.title': 'Our Mission',
    'about.mission.text': 'To deliver world-class construction and trading solutions that exceed client expectations, while maintaining the highest standards of safety, quality, and sustainability. We are committed to building lasting relationships and contributing to Qatar\'s development vision.',
    'about.vision.title': 'Our Vision',
    'about.vision.text': 'Rock Solid aims to become a leading company in the contracting, construction, and industrial sectors across the Middle East. The company is committed to delivering high-quality services in accordance with international quality standards, while placing customer satisfaction at the forefront of its priorities We also strive to empower our employees by encouraging them to grow into leadership positions based on their administrative and managerial qualifications. In addition, we work continuously to provide highly trained professionals in the field and to develop and improve both local and international execution methods in order to achieve excellence and sustainable growth.',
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
    'services.general_construction.title': 'Execution of foundation stages from excavation until the plastering stage',
    'services.general_construction.description': 'Execution of all structural construction stages, starting from excavation and foundation works up to the plastering stage, ensuring strong and reliable building structures.',
    'services.general_construction.features.residential': '',
    'services.general_construction.features.commercial': '',
    'services.general_construction.features.industrial': '',
    'services.general_construction.features.renovation': '',
    'services.general_construction.features.repairs': '',
    
    'services.project_management.title': 'Execution of electrical works until final handover to Kahramaa',
    'services.project_management.description': 'Professional execution of electrical installations and systems according to approved standards, until final inspection and handover to the electricity authority.',
    'services.project_management.features.planning': '',
    'services.project_management.features.budget': '',
    'services.project_management.features.quality': '',
    'services.project_management.features.risk': '',
    'services.project_management.features.stakeholders': '',
    
    'services.building_materials_trading.title': 'Execution of all types of tiling works',
    'services.building_materials_trading.description': 'Installation of all types of tiles and flooring with high precision, ensuring durability, quality finishing, and aesthetic appearance.',
    'services.building_materials_trading.features.cement': '',
    'services.building_materials_trading.features.steel': '',
    'services.building_materials_trading.features.finishing': '',
    'services.building_materials_trading.features.electrical': '',
    'services.building_materials_trading.features.safety': '',
    
    'services.civil_engineering.title': 'Execution of stone facade works',
    'services.civil_engineering.description': 'Construction and installation of natural and decorative stone facades that enhance the durability and visual appeal of buildings',
    'services.civil_engineering.features.structural': '',
    'services.civil_engineering.features.site': '',
    'services.civil_engineering.features.infrastructure': '',
    'services.civil_engineering.features.soil': '',
    'services.civil_engineering.features.drainage': '',
    
    'services.mep_services.title': 'Gypsum & Decorative Works',
    'services.mep_services.description': 'Design and installation of gypsum ceilings and decorative elements that add elegance and modern style to interior spaces.',
    'services.mep_services.features.hvac': '',
    'services.mep_services.features.electrical': '',
    'services.mep_services.features.plumbing': '',
    'services.mep_services.features.fire': '',
    'services.mep_services.features.smart': '',
    
    'services.maintenance_services.title': 'Plumbing and drainage works',
    'services.maintenance_services.description': 'Installation of plumbing and drainage systems using high-quality materials to ensure efficient water supply and waste management.',
    'services.maintenance_services.features.regular': '',
    'services.maintenance_services.features.emergency': '',
    'services.maintenance_services.features.facility': '',
    'services.maintenance_services.features.inspection': '',
    'services.maintenance_services.features.preventive': '',
    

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
    'project.one': 'Villa Bani Hajar',
    'project.one.one': 'Two Floors – Penthouse – External Majlis – External Annex – Driver’s Room',
    'project.one.one.one': 'Two Floors – Penthouse – External Majlis – External Annex ',

    'project.two': 'Al-Manasier',
    'project.two.two': 'Two Floors – Penthouse – Driver’s Room',

    'project.three': 'Al-Khiesa',
    'project.four': 'Rodet Al-Hamama',
    'project.four.four':  'Two Floors – Penthouse – External Annex - External Kitchen - Driver’s Room',

    'project.five': 'Workers Accommodation Abo-Nakhla',
    'project.five.five': 'Four-Story Building - Outdoor Guard Room',

    'project.six': 'Gypsum Works',
    'project.seven': 'Decorative Works',
    'project.eight': 'Villa Al-Ghuwayriyah',
    'project.nine': 'Umm-Salal Ali',
    'project.ten': 'Majlis Villa - Umm Qarn',
    'project.eleven': 'Villa Al-Froush',
    'project.twelve': 'Villa Umm Qarn',


    'project.one.location':'Al Rayyan, Qatar' ,
    'project.four.location': 'Al Daayen, Qatar',
    'project.five.location': 'Al Shahaniya, Qatar',
    'project.location': 'Doha, Qatar',
    'project.eight.location': 'Al-Ghuwayriyah, Qatar',
    'project.eleven.location': 'Al-Froush, Umm Salal',
    'project.twelve.location': 'Umm Qarn, Al Daayen',


    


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
    'contact.hero.texttitle': 'Let’s connect and bring your vision to life',
    'contact.info.title': 'Contact Information',
    'contact.info.address': 'Umm Salal Muhammad 71 – Street 726 – Building 11 – Office No 1',
    'contact.info.phone': '+974 30660400',
    'contact.info.email': 'info@rocksolidqatar.com',
    'contact.info.visit': 'Visit Our Office',
    'contact.info.team': 'Our team of experts is standing by to turn your vision into reality. Contact us today for a free consultation',
    'contact.hours.title': 'P.O. Box',
    'contact.hours.weekday': '12269',
    'contact.hours.weekend': '',
    'contact.hours.closed': '',
    'contact.info.ready': '? Ready to Build Your Dream Project ',
    'contact.info.form': 'Fill out the form below and our team will get back to you within 24 hours',

  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.services': 'التخصصات',
    'nav.projects': 'المشاريع',
    'nav.contact': 'اتصل بنا',

    // Homepage
    'hero.title1': 'نبني التميز',
    'hero.title2': 'لمستقبل قطر',
    'hero.subtitle': 'شركة رائدة في مجال البناء والتجارة تقدم مشاريع عالمية المستوى بدقة ونزاهة.',
    'hero.getStarted': 'ابدأ الآن',
    'hero.viewProjects': 'عرض المشاريع',

    'intro.title': 'شريك البناء الموثوق في قطر',
    'intro.text1': 'منذ تأسيس شركة روك سولد للتجارة والمقاولات عام 2011، استطاعت الشركة أن تكتسب مكانة متميزة في قطاع المقاولات من خلال الالتزام بنزاهة التعامل والدقة في تنفيذ الأعمال والحرص على تسليم المشاريع في مواعيدها المحددة.',
    'intro.text2': ' ويعود ذلك إلى اعتماد الشركة على فريق من العمالة المتخصصة والمؤهلة في مختلف مجالات البناء، مما ساهم في بناء ثقة قوية مع عملائنا وإبرام العديد من العقود مع شركات المقاولات الكبرى.    ',
    'intro.learnMore': 'تعرف على المزيد عنا',

    'services.title': 'التخصصات',
    'services.subtitle': 'حلول بناء وتجارة شاملة مصممة خصيصاً لاحتياجاتك',
    'services.construction': 'تنفيذ مراحل التأسيس من الحفر وحتى مرحلة البلاستر ',
    'services.construction.desc': '',
    'services.projectManagement': ' تنفيذ الأعمال الكهربائية حتى التسليم لكهرماء',
    'services.projectManagement.desc': '',
    'services.materials': 'تنفيذ أعمال البلاط بكل أنواعه',
    'services.materials.desc': '      .',
    'services.tiling': '  تنفيذ أعمال واجهات الحجر',
    'services.gypsum': 'تنفيذ كافة أعمال الجبس والديكور',
    'services.plumping': 'تنفيذ أعمال السباكة والصرف الصحي',
    'services.learnMore': 'د',

    'projects.title': ' تنفيذ الأعمال الكهربائية حتى التسليم لكهرماء',
    'projects.subtitle': 'عرض التزامنا بالتميز والابتكار',
    'projects.viewProject': ' ',
    'projects.viewAll': 'عرض جميع المشاريع',
    'projects.commercial': 'بني هاجر',
    'projects.commercial.cat': '',
    'projects.villa': ' روضة الحمام ',
    'projects.villa.cat': '',
    'projects.warehouse': 'سكن العمال',
    'projects.warehouse.cat': '',

    'stats.experience': ' تنفيذ أعمال البلاط بكل أنواعه ',
    'stats.projects': 'مشروع منجز',
    'stats.clients': 'عميل راضٍ',
    'stats.awards': 'جائزة',

    'cta.title': 'هل أنت مستعد لبدء مشروعك؟',
    'cta.subtitle': 'لنبني شيئًا استثنائيًا معًا. اتصل بنا اليوم لمناقشة احتياجات البناء الخاصة بك.',
    'cta.button': 'اتصل بنا الآن',

    // Footer
    'footer.tagline': 'بناء مستقبل قطر بالتميز والنزاهة والابتكار منذ عام 2011.',
    'footer.quickLinks': 'روابط سريعة',
    'footer.services': 'التخصصات',
    'footer.service1': 'البناء العام',
    'footer.service2': 'إدارة المشاريع',
    'footer.service3': 'مواد البناء',
    'footer.service4': 'الهندسة المدنية',
    'footer.service5': 'خدمات MEP',
    'footer.contact': 'اتصل بنا',
    'footer.copyright': 'روك سولد للإنشاءات والتجارة. جميع الحقوق محفوظة.',

    // About Page
    'about.hero.title': 'من نحن',
    'about.hero.subtitle': 'بناء مستقبل قطر بالتميز والنزاهة',
    'about.story.title': 'قصتنا',
    'about.story.text1':  '،شركة روك سولد للتجارة والمقاولات تأسست في العام (2011) واكتسبت الأفضلية والتميز بين الشركات بسبب نزاهة التعامل والالتزام بالمواعيد نسبة لوجود عدد كافٍ من العمالة المتخصصة جاهزة للعمل في شتى التخصصات',
    'about.story.text2': ' ،لذلك اكتسبت ثقه لدى العملاء، ولنا العديد من العقود المبرمة مع شركات المقاولات الكبرى،',
    'about.story.text3': ' وقد تخصصت الشركة منذ إنطلاقها في أعمال المقاولات المختلفة مثل أعمال الهياكل الخرسانية للمباني السكنية وأعمال التشطيبات والأعمال الكهربائية وأعمال السباكة وغيرها من الأعمال التي تتعلق بمجال البنا',
    'about.mission.title': 'مهمتنا',
    'about.mission.text': 'تقديم حلول بناء وتجارة عالمية المستوى تتجاوز توقعات العملاء، مع الحفاظ على أعلى معايير السلامة والجودة والاستدامة. نحن ملتزمون ببناء علاقات دائمة والمساهمة في رؤية تطوير قطر.',
    'about.vision.title': 'رؤيتنا',
    'about.vision.text': '.تسعى شركة روك سولد إلى أن تصبح الشركة الرائده على مستوى قطاع المقاولات ومجال الصناعة والتشييد في الشرق الأوسط. كما تلتزم الشركة بتقديم مستوى عالي من الخدمات طبقاً لمعايير الجوده وحرصاً في المقام الأول على إرضاء عملائها وتشجيع العاملين بها للحصول على مناصب وقيادات وذلك تتبعا لمؤهلاتهم الإدارية والإرشادية. كما نعمل على توفير الكوادر المدربه في المجال ونسعى للتطوير الدائم لسبل التنفيذ المحلية والعالمية',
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
    'about.team.text': 'تعمل روك سولد بفريق من أكثر من 200 محترف متفان، بما في ذلك مهندسون ذوو خبرة، وحرفيون ماهرون، ومصممون مبتكرون. معًا، نجلب عقودًا من الخبرة المشتركة لكل مشروع.',

    // Services Page
    'services.hero.title': 'التخصصات',
    'services.hero.subtitle': 'حلول شاملة للبناء والتجارة',
    'services.general_construction.title': 'تنفيذ مراحل التأسيس من الحفر وحتى مرحلة البلاستر',
    'services.general_construction.description': 'تنفيذ جميع مراحل الأعمال الإنشائية بدءًا من أعمال الحفر والأساسات وحتى مرحلة البلاستر، مع ضمان تنفيذ هيكل إنشائي قوي ومتقن.',
    'services.general_construction.features.residential': '',
    'services.general_construction.features.commercial': '  ',
    'services.general_construction.features.industrial': ' ',
    'services.general_construction.features.renovation': '  ',
    'services.general_construction.features.repairs': '  ',
    
    'services.project_management.title': 'تنفيذ الأعمال الكهربائية حتى التسليم لكهرماء ',
    'services.project_management.description': ' تنفيذ جميع الأعمال الكهربائية وفق المعايير المعتمدة وحتى مرحلة الفحص والتسليم للجهات المختصة بالكهرباء.',
    'services.project_management.features.planning': 'تخطيط المشاريع الشامل',
    'services.project_management.features.budget': 'مراقبة الميزانية وإدارة التكاليف',
    'services.project_management.features.quality': 'ضمان ومراقبة الجودة',
    'services.project_management.features.risk': 'إدارة وتخفيف المخاطر',
    'services.project_management.features.stakeholders': 'إدارة اتصالات أصحاب المصلحة',
    
    'services.building_materials_trading.title': '  تنفيذ أعمال البلاط بكل أنواعه',
    'services.building_materials_trading.description': '  تنفيذ وتركيب جميع أنواع البلاط والأرضيات بدقة عالية مع ضمان الجودة والمتانة والمظهر الجمالي.',
    'services.building_materials_trading.features.cement': 'الأسمنت والخرسانة والركام',
    'services.building_materials_trading.features.steel': 'الفولاذ ومواد التسليح',
    'services.building_materials_trading.features.finishing': 'مواد التشطيب والتركيبات',
    'services.building_materials_trading.features.electrical': 'الإمدادات الكهربائية والميكانيكية',
    'services.building_materials_trading.features.safety': 'معدات وأدوات السلامة',
    
    'services.civil_engineering.title': ' تنفيذ أعمال واجهات الحجر',
    'services.civil_engineering.description': ' تنفيذ وتركيب واجهات الحجر الطبيعي والديكوري بما يضمن المتانة والمظهر الجمالي المميز للمباني.',
    'services.civil_engineering.features.structural': '',
    'services.civil_engineering.features.site': '',
    'services.civil_engineering.features.infrastructure': '',
    'services.civil_engineering.features.soil': '',
    'services.civil_engineering.features.drainage': '',
    
    'services.mep_services.title': 'تنفيذ كافة أعمال الجبس والديكور ',
    'services.mep_services.description': ' تنفيذ أعمال الجبس والأسقف المعلقة والديكورات الداخلية لإضفاء لمسة جمالية عصرية على المساحات الداخلية.',
    'services.mep_services.features.hvac': '',
    'services.mep_services.features.electrical': '',
    'services.mep_services.features.plumbing': '',
    'services.mep_services.features.fire': '',
    'services.mep_services.features.smart': '',
    
    'services.maintenance_services.title': ' تنفيذ أعمال السباكة والصرف الصحي',
    'services.maintenance_services.description': ' تنفيذ أعمال السباكة وشبكات الصرف الصحي باستخدام مواد عالية الجودة لضمان كفاءة توزيع المياه والتصريف.',
    'services.maintenance_services.features.regular': '',
    'services.maintenance_services.features.emergency': '',
    'services.maintenance_services.features.facility': ' ',
    'services.maintenance_services.features.inspection': '  ',
    'services.maintenance_services.features.preventive': '',
    
    'process.consultation.title': 'تنفيذ أعمال الصبغ الداخلي والخارجي',
    'process.consultation.description': '',
    'process.planning_design.title': ' ',
    'process.planning_design.description': '',
    'process.approval_permits.title': ' ',
    'process.approval_permits.description': '',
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
    'project.one': 'فيلا بني هاجر',
    'project.one.one': 'دورين - بنت هاوس - مجلس خارجي - ملحق خارجي - غرفة سائق',
    'project.one.one.one': 'دورين - بنت هاوس - مجلس خارجي - ملحق خارجي  ',

    'project.one.location':'الريان، قطر' ,
    'project.four.location': 'الظعاين، قطر',
    'project.five.location': 'الشحانية، قطر',
    'project.location': 'الدوحه، قطر',
    'project.eight.location': 'الغويرية',
    'project.eleven.location': 'الفروش، أم صلال',
        'project.twelve.location': 'ام قرن، الظعاين',
    


    'project.two': 'المناصير',
    'project.two.two': 'دورين - بنت هاوس - غرفة سائق',


    'project.three': 'الخيسة',
    'project.four': 'روضة الحمامه',
    'project.four.four': 'دورين - بنت هاوس - مجلس خارجي - مطبخ خارجي - غرفة سائق',


    'project.five': 'مبنى عمال أبونخله',
    'project.five.five': 'مبنى اربعة أدوار - غرفة حارس خارجي',

    'project.six': ' أعمال جبس',
    'project.seven': 'أعمال ديكور ',
    'project.eight': 'فيلا الغويرية',
    'project.nine': 'ام صلال علي',
    'project.ten': 'مجلس فيلا أم قرن ',
    'project.eleven': 'فيلا الفروش',
    'project.twelve': 'فيلا أم قرن ',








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
    'contact.hero.texttitle': 'دعونا نتواصل ونحوّل رؤيتك إلى واقع',
    'contact.info.title': 'معلومات الاتصال',
    'contact.info.address': 'ام صلال محمد ٧١ - شارع ٧٢٦ - مبني ١١ - مكتب رقم ١ ',
    'contact.info.phone': ' ٣٠٦٦٠٤٠٠ ٩٧٤+',
    'contact.info.email': 'info@rocksolidqatar.com',
    'contact.info.visit': 'تفضل بزيارة مكتبنا',
    'contact.info.ready': ' جاهز لبناء مشروع أحلامك ؟',
    'contact.info.team': 'فريقنا من الخبراء على أتم الاستعداد لتحويل رؤيتك إلى واقع ملموس. تواصل معنا اليوم للحصول على استشارة ',
    'contact.hours.title': 'صندوق البريد',
    'contact.hours.weekday': '١٢٢٦٩',
    'contact.hours.weekend': '١٢٢٦٩',
    'contact.hours.closed': '١٢٢٦٩',
    'contact.info.form': 'يرجى ملء النموذج أدناه، وسيقوم فريقنا بالتواصل معك خلال 24 ساعة',

  },
};
