import { Target, Eye, Award, Users, Shield, Lightbulb } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useLanguage } from '../contexts/LanguageContext';

export function AboutPage() {
  const { t } = useLanguage();

  const values = [
    {
      icon: Shield,
      title: t('about.values.integrity'),
      description: t('about.values.integrity.desc'),
    },
    {
      icon: Award,
      title: t('about.values.excellence'),
      description: t('about.values.excellence.desc'),
    },
    {
      icon: Lightbulb,
      title: t('about.values.innovation'),
      description: t('about.values.innovation.desc'),
    },
    {
      icon: Users,
      title: t('about.values.safety'),
      description: t('about.values.safety.desc'),
    },
  ];

  const timeline = [
    { year: '2010', event: 'Company Founded', description: 'Started as a small construction firm in Doha' },
    { year: '2013', event: 'Major Expansion', description: 'Expanded to building materials trading' },
    { year: '2016', event: 'ISO Certification', description: 'Achieved ISO 9001:2015 quality certification' },
    { year: '2019', event: 'Regional Growth', description: 'Opened new branch offices across Qatar' },
    { year: '2022', event: 'Award Winner', description: 'Received Qatar Construction Excellence Award' },
    { year: '2026', event: 'Industry Leader', description: 'Recognized as top construction company in Qatar' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1762146828422-50a8bd416d3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmUlMjBibHVlcHJpbnRzJTIwZW5naW5lZXJ8ZW58MXx8fHwxNzcxOTcyODk0fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="About us"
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
          <h1 className="text-5xl md:text-6xl font-bold mb-6">{t('about.hero.title')}</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            {t('about.hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-primary/20"></div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1759771611523-0cc0366b8333?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwY29uc3RydWN0aW9uJTIwcHJvamVjdCUyMGNvbmNyZXRlfGVufDF8fHx8MTc3MTk3Mjg5Mnww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Construction project"
                  className="relative w-full h-[500px] object-cover"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="flex gap-2 mb-4">
                <div className="w-2 h-2 bg-primary"></div>
                <div className="w-2 h-2 bg-primary/60"></div>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-accent mb-6">
                {t('about.story.title')}
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                {t('about.story.text1')}
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                {t('about.story.text2')}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t('about.story.text3')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="bg-white p-12">
              <div className="w-16 h-16 bg-primary flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-accent mb-4">{t('about.mission.title')}</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t('about.mission.text')}
              </p>
            </div>

            {/* Vision */}
            <div className="bg-accent text-white p-12">
              <div className="w-16 h-16 border-4 border-primary flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold mb-4">{t('about.vision.title')}</h3>
              <p className="text-lg leading-relaxed text-gray-200">
                {t('about.vision.text')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex gap-2 justify-center mb-4">
              <div className="w-2 h-2 bg-primary"></div>
              <div className="w-2 h-2 bg-primary/60"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-accent mb-4">{t('about.values.title')}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('about.values.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-secondary group-hover:bg-primary mx-auto mb-6 flex items-center justify-center transition-colors">
                  <value.icon className="w-10 h-10 text-accent group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-accent mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 bg-accent text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex gap-2 justify-center mb-4">
              <div className="w-2 h-2 bg-primary"></div>
              <div className="w-2 h-2 bg-primary/60"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">{t('about.journey.title')}</h2>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              {t('about.journey.subtitle')}
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-primary/30 transform -translate-x-1/2"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="bg-white/5 backdrop-blur-sm p-6 border-l-4 border-primary">
                      <div className="text-primary text-3xl font-bold mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold mb-2">{item.event}</h3>
                      <p className="text-gray-300">{item.description}</p>
                    </div>
                  </div>
                  
                  {/* Center dot */}
                  <div className="hidden md:flex absolute left-1/2 w-6 h-6 bg-primary border-4 border-accent rounded-full transform -translate-x-1/2"></div>
                  
                  <div className="hidden md:block w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex gap-2 justify-center mb-4">
            <div className="w-2 h-2 bg-primary"></div>
            <div className="w-2 h-2 bg-primary/60"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-accent mb-6">{t('about.team.title')}</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
            {t('about.team.text')}
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground uppercase tracking-wider text-sm">Engineers</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">120+</div>
              <div className="text-muted-foreground uppercase tracking-wider text-sm">Skilled Workers</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">20+</div>
              <div className="text-muted-foreground uppercase tracking-wider text-sm">Architects</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">15+</div>
              <div className="text-muted-foreground uppercase tracking-wider text-sm">Safety Officers</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}