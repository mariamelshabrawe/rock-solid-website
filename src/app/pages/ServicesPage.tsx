import { Building2, Hammer, Package, Wrench, Ruler, Zap, ArrowRight, Shovel, PaintRoller, BrickWall } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';

export function ServicesPage() {
  const { t } = useLanguage();
  const services = [
    {
      icon: Shovel,
      title: t('services.general_construction.title'),
      description: t('services.general_construction.description'),
      features: [
       
      ],
      image: '/elmanaser.png',
    },
    {
      icon: Zap,
      title: t('services.project_management.title'),
      description: t('services.project_management.description'),
      features: [
      ],
      image: '/bani-hagar.png',
    },
    {
      icon: Building2,
      title: t('services.building_materials_trading.title'),
      description: t('services.building_materials_trading.description'),
      features: [
      ],
      image: '/taht-tashteb.png',
    },
    {
      icon: BrickWall,
      title: t('services.civil_engineering.title'),
      description: t('services.civil_engineering.description'),
      features: [
      ],
      image: '/decor2.png',
    },
    {
      icon: PaintRoller,
      title: t('services.mep_services.title'),
      description: t('services.mep_services.description'),
      features: [
      ],
      image: '/gebs.png',
    },
    {
      icon: Wrench,
      title: t('services.maintenance_services.title'),
      description: t('services.maintenance_services.description'),
      features: [
      ],
      image: '/rodet-elhamam3.png',
    },
  ];

  const process = [
    {
      number: '01',
      title: t('process.consultation.title'),
      description: t('process.consultation.description'),
    },
    {
      number: '02',
      title: t('process.planning_design.title'),
      description: t('process.planning_design.description'),
    },
    {
      number: '03',
      title: t('process.approval_permits.title'),
      description: t('process.approval_permits.description'),
    },
    {
      number: '04',
      title: t('process.execution.title'),
      description: t('process.execution.description'),
    },
    {
      number: '05',
      title: t('process.delivery.title'),
      description: t('process.delivery.description'),
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="public/elkhesa.png"
            alt="Our services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-accent/80"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center">
          <div className="flex gap-2 justify-center mb-4">
            <div className="w-3 h-3 bg-primary"></div>
            <div className="w-3 h-3 bg-primary/70"></div>
            <div className="w-3 h-3 bg-primary/40"></div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">{t('services.hero.title')}</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            {t('services.hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="w-16 h-16 bg-primary flex items-center justify-center mb-6">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-accent mb-4">{service.title}</h2>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-primary mt-2 flex-shrink-0"></div>
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="relative">
                    <div className={`absolute ${index % 2 === 0 ? '-top-6 -left-6' : '-bottom-6 -right-6'} w-full h-full border-4 border-primary/20`}></div>
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="relative w-full h-[400px] object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
   
    </div>
  );
}