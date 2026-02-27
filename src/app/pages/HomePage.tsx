import { Link } from 'react-router';
import { ArrowRight, Building2, Hammer, Package, TrendingUp, Users, Award } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useLanguage } from '../contexts/LanguageContext';

export function HomePage() {
  const { t } = useLanguage();

  const services = [
    {
      icon: Building2,
      title: t('services.construction'),
      description: t('services.construction.desc'),
    },
    {
      icon: Hammer,
      title: t('services.projectManagement'),
      description: t('services.projectManagement.desc'),
    },
    {
      icon: Package,
      title: t('services.materials'),
      description: t('services.materials.desc'),
    },
  ];

  const projects = [
    {
      title: t('projects.commercial'),
      category: t('projects.commercial.cat'),
      image: 'https://images.unsplash.com/photo-1553601581-8a1f1010efbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZyUyMGZhY2FkZXxlbnwxfHx8fDE3NzE5NzI4OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: t('projects.villa'),
      category: t('projects.villa.cat'),
      image: 'https://images.unsplash.com/photo-1760129745103-91c4022ed5fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2aWxsYSUyMHJlc2lkZW50aWFsJTIwY29uc3RydWN0aW9ufGVufDF8fHx8MTc3MTk3Mjg5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: t('projects.warehouse'),
      category: t('projects.warehouse.cat'),
      image: 'https://images.unsplash.com/photo-1715783058277-812b50959e10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwd2FyZWhvdXNlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzcxODg4NzgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const stats = [
    { icon: TrendingUp, value: '14+', label: t('stats.experience') },
    { icon: Building2, value: '350+', label: t('stats.projects') },
    { icon: Users, value: '500+', label: t('stats.clients') },
    { icon: Award, value: '25+', label: t('stats.awards') },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1739708074380-2552af227a56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwYnVpbGRpbmclMjBRYXRhcnxlbnwxfHx8fDE3NzE5NzI4OTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Construction site"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-accent/90 to-accent/70"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-3xl">
            {/* Geometric accent */}
            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 bg-primary"></div>
              <div className="w-3 h-3 bg-primary/70"></div>
              <div className="w-3 h-3 bg-primary/40"></div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              {t('hero.title1')}
              <br />
              <span className="text-primary">{t('hero.title2')}</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-primary/90 text-white uppercase tracking-wider transition-colors"
              >
                {t('hero.getStarted')}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white hover:bg-white hover:text-accent text-white uppercase tracking-wider transition-colors"
              >
                {t('hero.viewProjects')}
              </Link>
            </div>
          </div>
        </div>

        {/* Geometric decoration */}
        <div className="absolute bottom-0 right-0 w-64 h-64 opacity-10">
          <div className="absolute top-0 right-0 w-32 h-32 border-4 border-white"></div>
          <div className="absolute bottom-0 right-32 w-32 h-32 border-4 border-white transform rotate-45"></div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex gap-2 mb-4">
                <div className="w-2 h-2 bg-primary"></div>
                <div className="w-2 h-2 bg-primary/60"></div>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-accent mb-6">
                {t('intro.title')}
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                {t('intro.text1')}
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {t('intro.text2')}
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-primary hover:gap-4 transition-all uppercase tracking-wider font-semibold"
              >
                {t('intro.learnMore')}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-full h-full border-4 border-primary/20"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1552879890-3a06dd3a06c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjB3b3JrZXJzJTIwc2FmZXR5JTIwaGVsbWV0c3xlbnwxfHx8fDE3NzE5MjE1NjF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Construction team"
                className="relative w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex gap-2 justify-center mb-4">
              <div className="w-2 h-2 bg-primary"></div>
              <div className="w-2 h-2 bg-primary/60"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-accent mb-4">{t('services.title')}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('services.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-8 hover:shadow-xl transition-shadow group">
                <div className="w-16 h-16 bg-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-accent mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-primary hover:gap-4 transition-all uppercase tracking-wider text-sm font-semibold"
                >
                  {t('services.learnMore')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex gap-2 justify-center mb-4">
              <div className="w-2 h-2 bg-primary"></div>
              <div className="w-2 h-2 bg-primary/60"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-accent mb-4">{t('projects.title')}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('projects.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {projects.map((project, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative overflow-hidden h-[350px] mb-4">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/80 transition-colors duration-300 flex items-center justify-center">
                    <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider font-semibold">
                      {t('projects.viewProject')}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-accent mb-1">{project.title}</h3>
                    <p className="text-sm text-muted-foreground uppercase tracking-wider">{project.category}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-primary" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent/90 text-white uppercase tracking-wider transition-colors"
            >
              {t('projects.viewAll')}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-accent text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 border-4 border-primary flex items-center justify-center">
                    <stat.icon className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-gray-400 uppercase tracking-wider text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t('cta.title')}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {t('cta.subtitle')}
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-gray-100 text-accent uppercase tracking-wider transition-colors"
          >
            {t('cta.button')}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
