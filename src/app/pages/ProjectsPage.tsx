import { useState } from 'react';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';

export function ProjectsPage() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: t('project.one'),
      category: 'commercial',
      location: t('project.one.location'),
      //year: '2025',
      description:  t('project.one.one'),
      image: '/bani-hagar.png',
      //size: '50,000 sqm',
      //status: 'Completed',
    },
    {
      id: 2,
      title:  t('project.one'),
      category: 'residential',
      location: t('project.one.location'),
      //year: '2024',
      description:   t('project.one.one.one'),
      image: '/bani-hagar2.png',
      size: '30,000 sqm',
      status: 'Completed',
    },
    {
      id: 3,
      title: t('project.four'),
      category: 'industrial',
      location: t('project.four.location'),
      //year: '2025',
      description: t('project.four.four'),
      image: '/taht-tashteb.png',
      size: '75,000 sqm',
      status: 'Completed',
    },
    {
      id: 4,
      title: t('project.four'),
      category: 'commercial',
      location: t('project.four.location'),
      //year: '2024',
      description: t('project.four.four'),
      image: '/rodet-elhamam3.png',
      size: '40,000 sqm',
      status: 'Completed',
    },
    {
      id: 5,
      title: t('project.three'),
      category: 'residential',
      location:  t('project.four.location'),
      //year: '2023',
      description: t('project.four.four'),
      image: '/elkhesa.png',
      size: '35,000 sqm',
      status: 'Completed',
    },
    {
      id: 6,
      title: t('project.two'),
      category: 'industrial',
      location:  t('project.location'),
      //year: '2023',
      description:  t('project.two.two'),
      image: '/elmanaser.png',
      size: '60,000 sqm',
      status: 'Completed',
    },
    {
      id: 7,
      title: t('project.six'),
      category: 'commercial',
      location:   t('project.location'),
      //year: '2024',
      description: '',
      image: '/gebs.png',
      size: '40,000 sqm',
      status: 'Completed',
    },
    {
      id: 8,
      title: t('project.seven'),
      category: 'residential',
      location: t('project.location'),
      //year: '2023',
      description: '',
      image: '/decor.png',
      size: '35,000 sqm',
      status: 'Completed',
    },
    {
      id: 10,
      title: t('project.five'),
      category: 'residential',
      location: t('project.location'),
      //year: '2023',
      description: t('project.five.five'),
      image: '/sakan-omal.png',
      //size: '35,000 sqm',
      //status: 'Completed',
    },
    {
      id: 9,
      title: t('project.four'),
      category: 'residential',
      location:  t('project.four.location'),
      //year: '2023',
      description: t('project.one.one.one'),
      image: '/rodet-elhamam.png',
      //size: '35,000 sqm',
      //status: 'Completed',
    },
  
    {
      id: 11,
      title: t('project.four'),
      category: 'industrial',
      location:  t('project.four.location'),
      //year: '2023',
      description: t('project.one.one.one'),
      image: '/rodet-elhamam2.png',
      size: '60,000 sqm',
      status: 'Completed',
    },
    {
      id: 12,
      title: t( 'project.eight'),
      category: 'industrial',
      location:  t('project.eight.location'),
      //year: '2023',
      //description: t('project.one.one.one'),
      image: '/villa-ghoerya.jpeg',
      size: '60,000 sqm',
      status: 'Completed',
    },
    {
      id: 13,
      title: t('project.one'),
      category: 'industrial',
      location:  t('project.one.location'),
      //year: '2023',
      //description: t('project.one.one.one'),
      image: '/bani-hagar4.jpeg',
      size: '60,000 sqm',
      status: 'Completed',
    },
    {
      id: 14,
      title: t('project.nine'),
      category: 'industrial',
      location:  t('project.nine'),
      //year: '2023',
      //description: t('project.one.one.one'),
      image: '/om-salal.jpeg',
      size: '60,000 sqm',
      status: 'Completed',
    },
    {
      id: 15,
      title: t('project.one'),
      category: 'industrial',
      location:  t('project.one.location'),
      //year: '2023',
      //description: t('project.one.one.one'),
      image: '/bani-hagar5.jpeg',
      size: '60,000 sqm',
      status: 'Completed',
    },
    {
      id: 16,
      title: t('project.two'),
      category: 'industrial',
      location: t('project.location'),
      //year: '2023',
      //description: t('project.one.one.one'),
      image: '/elmanaser2.jpeg',
      size: '60,000 sqm',
      status: 'Completed',
    },
    {
      id: 17,
      title: t('project.ten'),
      category: 'industrial',
      location:  t( 'project.twelve.location'),
      //year: '2023',
      //description: t('project.one.one.one'),
      image: '/om-qarn.jpeg',
      size: '60,000 sqm',
      status: 'Completed',
    },
    {
      id: 18,
      title: t('project.eleven'),
      category: 'industrial',
      location:  t('project.eleven.location'),
      //year: '2023',
      //description: t('project.one.one.one'),
      image: '/villa-alfarosh.jpeg',
      size: '60,000 sqm',
      status: 'Completed',
    },
    {
      id: 19,
      title: t('project.twelve'),
      category: 'industrial',
      location:  t( 'project.twelve.location'),
      //year: '2023',
      //description: t('project.one.one.one'),
      image: '/om-qarn2.jpeg',
      size: '60,000 sqm',
      status: 'Completed',
    },
    
    
  ];

  {/* Filter Section */}
  const categories = [
    { id: 'all', label: t('projects.filter.all') },

  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1762146828422-50a8bd416d3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmUlMjBibHVlcHJpbnRzJTIwZW5naW5lZXJ8ZW58MXx8fHwxNzcxOTcyODk0fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Our projects"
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
          <h1 className="text-5xl md:text-6xl font-bold mb-6">{t('projects.hero.title')}</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            {t('projects.hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`px-6 py-3 uppercase tracking-wider text-sm transition-colors ${
                  filter === category.id
                    ? 'bg-primary text-white'
                    : 'bg-secondary text-foreground hover:bg-primary hover:text-white'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="bg-white group cursor-pointer hover:shadow-2xl transition-shadow">
                <div className="relative overflow-hidden h-[300px]">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors"></div>
                </div>
                
                <div className="p-6">
                  <div className="mb-3">
                   
                  </div>
                  
                  <h3 className="text-xl font-bold text-accent mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                  
                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                       <MapPin className="w-4 h-4 text-primary" /> 
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      {/* <Calendar className="w-4 h-4 text-primary" /> */}
                      <span>{project.year}</span>
                    </div>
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