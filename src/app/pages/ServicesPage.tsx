import { Building2, Hammer, Package, Wrench, Ruler, Zap, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';

export function ServicesPage() {
  const { t } = useLanguage();
  const services = [
    {
      icon: Building2,
      title: t('services.general_construction.title'),
      description: t('services.general_construction.description'),
      features: [
        t('services.general_construction.features.residential'),
        t('services.general_construction.features.commercial'),
        t('services.general_construction.features.industrial'),
        t('services.general_construction.features.renovation'),
        t('services.general_construction.features.repairs'),
      ],
      image: 'https://images.unsplash.com/photo-1739708074380-2552af227a56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwYnVpbGRpbmclMjBRYXRhcnxlbnwxfHx8fDE3NzE5NzI4OTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: Hammer,
      title: t('services.project_management.title'),
      description: t('services.project_management.description'),
      features: [
        t('services.project_management.features.planning'),
        t('services.project_management.features.budget'),
        t('services.project_management.features.quality'),
        t('services.project_management.features.risk'),
        t('services.project_management.features.stakeholders'),
      ],
      image: 'https://images.unsplash.com/photo-1762146828422-50a8bd416d3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmUlMjBibHVlcHJpbnRzJTIwZW5naW5lZXJ8ZW58MXx8fHwxNzcxOTcyODk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: Package,
      title: t('services.building_materials_trading.title'),
      description: t('services.building_materials_trading.description'),
      features: [
        t('services.building_materials_trading.features.cement'),
        t('services.building_materials_trading.features.steel'),
        t('services.building_materials_trading.features.finishing'),
        t('services.building_materials_trading.features.electrical'),
        t('services.building_materials_trading.features.safety'),
      ],
      image: 'https://images.unsplash.com/photo-1769628547325-492ad06b29ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBtYXRlcmlhbHMlMjBzdGVlbCUyMGJlYW1zfGVufDF8fHx8MTc3MTk3Mjg5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: Ruler,
      title: t('services.civil_engineering.title'),
      description: t('services.civil_engineering.description'),
      features: [
        t('services.civil_engineering.features.structural'),
        t('services.civil_engineering.features.site'),
        t('services.civil_engineering.features.infrastructure'),
        t('services.civil_engineering.features.soil'),
        t('services.civil_engineering.features.drainage'),
      ],
      image: 'https://images.unsplash.com/photo-1759771611523-0cc0366b8333?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwY29uc3RydWN0aW9uJTIwcHJvamVjdCUyMGNvbmNyZXRlfGVufDF8fHx8MTc3MTk3Mjg5Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: Zap,
      title: t('services.mep_services.title'),
      description: t('services.mep_services.description'),
      features: [
        t('services.mep_services.features.hvac'),
        t('services.mep_services.features.electrical'),
        t('services.mep_services.features.plumbing'),
        t('services.mep_services.features.fire'),
        t('services.mep_services.features.smart'),
      ],
      image: 'https://images.unsplash.com/photo-1553601581-8a1f1010efbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZyUyMGZhY2FkZXxlbnwxfHx8fDE3NzE5NzI4OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: Wrench,
      title: t('services.maintenance_services.title'),
      description: t('services.maintenance_services.description'),
      features: [
        t('services.maintenance_services.features.regular'),
        t('services.maintenance_services.features.emergency'),
        t('services.maintenance_services.features.facility'),
        t('services.maintenance_services.features.inspection'),
        t('services.maintenance_services.features.preventive'),
      ],
      image: 'https://images.unsplash.com/photo-1715783058277-812b50959e10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwd2FyZWhvdXNlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzcxODg4NzgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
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
            src="https://images.unsplash.com/photo-1552879890-3a06dd3a06c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjB3b3JrZXJzJTIwc2FmZXR5JTIwaGVsbWV0c3xlbnwxfHx8fDE3NzE5MjE1NjF8MA&ixlib=rb-4.1.0&q=80&w=1080"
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
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-primary hover:gap-4 transition-all uppercase tracking-wider font-semibold"
                  >
                    Request a Quote
                    <ArrowRight className="w-5 h-5" />
                  </Link>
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

      {/* Process Section */}
      <section className="py-20 bg-accent text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex gap-2 justify-center mb-4">
              <div className="w-2 h-2 bg-primary"></div>
              <div className="w-2 h-2 bg-primary/60"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Process</h2>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              A streamlined approach to delivering exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {process.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white/5 backdrop-blur-sm p-6 h-full border-t-4 border-primary">
                  <div className="text-5xl font-bold text-primary/30 mb-4">{step.number}</div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{step.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary/30"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex gap-2 justify-center mb-4">
              <div className="w-2 h-2 bg-primary"></div>
              <div className="w-2 h-2 bg-primary/60"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-accent mb-4">Why Choose Rock Solid</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We bring expertise, reliability, and excellence to every project
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-secondary p-8 text-center">
              <div className="text-5xl font-bold text-primary mb-4">14+</div>
              <h3 className="text-xl font-bold text-accent mb-2">Years Experience</h3>
              <p className="text-muted-foreground">Proven track record in the industry</p>
            </div>
            <div className="bg-secondary p-8 text-center">
              <div className="text-5xl font-bold text-primary mb-4">100%</div>
              <h3 className="text-xl font-bold text-accent mb-2">Quality Assured</h3>
              <p className="text-muted-foreground">ISO certified quality standards</p>
            </div>
            <div className="bg-secondary p-8 text-center">
              <div className="text-5xl font-bold text-primary mb-4">24/7</div>
              <h3 className="text-xl font-bold text-accent mb-2">Customer Support</h3>
              <p className="text-muted-foreground">Always available for your needs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Need a Reliable Construction Partner?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Get in touch with us today to discuss your project requirements and receive a customized solution.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-gray-100 text-accent uppercase tracking-wider transition-colors"
          >
            Contact Us Today
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}