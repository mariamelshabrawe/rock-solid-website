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
      title: 'Al Wakrah Commercial Complex',
      category: 'commercial',
      location: 'Al Wakrah, Qatar',
      year: '2025',
      description: 'A modern 15-story commercial complex featuring retail spaces, offices, and parking facilities.',
      image: 'https://images.unsplash.com/photo-1553601581-8a1f1010efbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZyUyMGZhY2FkZXxlbnwxfHx8fDE3NzE5NzI4OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      size: '50,000 sqm',
      status: 'Completed',
    },
    {
      id: 2,
      title: 'Luxury Villa Development - Pearl Qatar',
      category: 'residential',
      location: 'The Pearl, Doha',
      year: '2024',
      description: 'Exclusive collection of 20 luxury villas with contemporary design and premium finishes.',
      image: 'https://images.unsplash.com/photo-1760129745103-91c4022ed5fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2aWxsYSUyMHJlc2lkZW50aWFsJTIwY29uc3RydWN0aW9ufGVufDF8fHx8MTc3MTk3Mjg5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      size: '30,000 sqm',
      status: 'Completed',
    },
    {
      id: 3,
      title: 'Industrial Warehouse Complex',
      category: 'industrial',
      location: 'Mesaieed, Qatar',
      year: '2025',
      description: 'State-of-the-art warehouse and logistics facility with advanced storage systems.',
      image: 'https://images.unsplash.com/photo-1715783058277-812b50959e10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwd2FyZWhvdXNlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzcxODg4NzgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      size: '75,000 sqm',
      status: 'Completed',
    },
    {
      id: 4,
      title: 'West Bay Tower Renovation',
      category: 'commercial',
      location: 'West Bay, Doha',
      year: '2024',
      description: 'Complete renovation and modernization of a 25-story office tower.',
      image: 'https://images.unsplash.com/photo-1739708074380-2552af227a56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwYnVpbGRpbmclMjBRYXRhcnxlbnwxfHx8fDE3NzE5NzI4OTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      size: '40,000 sqm',
      status: 'Completed',
    },
    {
      id: 5,
      title: 'Al Rayyan Residential Compound',
      category: 'residential',
      location: 'Al Rayyan, Qatar',
      year: '2023',
      description: 'Modern residential compound with 50 townhouses and community facilities.',
      image: 'https://images.unsplash.com/photo-1759771611523-0cc0366b8333?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwY29uc3RydWN0aW9uJTIwcHJvamVjdCUyMGNvbmNyZXRlfGVufDF8fHx8MTc3MTk3Mjg5Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      size: '35,000 sqm',
      status: 'Completed',
    },
    {
      id: 6,
      title: 'Manufacturing Facility',
      category: 'industrial',
      location: 'Ras Laffan, Qatar',
      year: '2023',
      description: 'Advanced manufacturing facility with specialized production lines.',
      image: 'https://images.unsplash.com/photo-1769628547325-492ad06b29ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBtYXRlcmlhbHMlMjBzdGVlbCUyMGJlYW1zfGVufDF8fHx8MTc3MTk3Mjg5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      size: '60,000 sqm',
      status: 'Completed',
    },
  ];

  const categories = [
    { id: 'all', label: t('projects.filter.all') },
    { id: 'commercial', label: t('projects.filter.commercial') },
    { id: 'residential', label: t('projects.filter.residential') },
    { id: 'industrial', label: t('projects.filter.industrial') },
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
                  <div className="absolute top-4 right-4">
                    <span className="bg-primary text-white px-3 py-1 text-xs uppercase tracking-wider">
                      {project.status}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors"></div>
                </div>
                
                <div className="p-6">
                  <div className="mb-3">
                    <span className="inline-block px-3 py-1 bg-secondary text-accent text-xs uppercase tracking-wider">
                      {project.category}
                    </span>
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
                      <Calendar className="w-4 h-4 text-primary" />
                      <span>{project.year}</span>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Size: <span className="text-accent font-semibold">{project.size}</span>
                    </span>
                    <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex gap-2 justify-center mb-4">
              <div className="w-2 h-2 bg-primary"></div>
              <div className="w-2 h-2 bg-primary/60"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-accent mb-4">Project Statistics</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-secondary">
              <div className="text-5xl font-bold text-primary mb-2">350+</div>
              <div className="text-muted-foreground uppercase tracking-wider text-sm">Total Projects</div>
            </div>
            <div className="text-center p-6 bg-secondary">
              <div className="text-5xl font-bold text-primary mb-2">120+</div>
              <div className="text-muted-foreground uppercase tracking-wider text-sm">Commercial</div>
            </div>
            <div className="text-center p-6 bg-secondary">
              <div className="text-5xl font-bold text-primary mb-2">180+</div>
              <div className="text-muted-foreground uppercase tracking-wider text-sm">Residential</div>
            </div>
            <div className="text-center p-6 bg-secondary">
              <div className="text-5xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground uppercase tracking-wider text-sm">Industrial</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Have a Project in Mind?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can bring your vision to life with our expertise and dedication.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-gray-100 text-accent uppercase tracking-wider transition-colors"
          >
            Start Your Project
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}