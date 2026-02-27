import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, Building2, MessageSquare } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useLanguage } from '../contexts/LanguageContext';

export function ContactPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      service: '',
      message: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: t('contact.form.phone'),
      details: [t('contact.info.phone')],
      description: '',
    },
    {
      icon: Mail,
      title: t('contact.form.email'),
      details: ['info@rocksolid.qa', 'projects@rocksolid.qa'],
      description: '',
    },
    {
      icon: MapPin,
      title: t('contact.form.address'),
      details: [t('contact.info.address')],
      description: '',
    },
    {
      icon: Clock,
      title: t('contact.hours.title'),
      details: ['Monday - Friday: 8:00 AM - 6:00 PM', 'Saturday: 9:00 AM - 2:00 PM', 'Sunday: Closed'],
      description: '',
    },
  ];

  const departments = [
    {
      icon: Building2,
      title: 'Project Inquiries',
      email: 'projects@rocksolid.qa',
      phone: '+974 1234 5678',
    },
    {
      icon: MessageSquare,
      title: 'General Questions',
      email: 'info@rocksolid.qa',
      phone: '+974 8765 4321',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1762146828422-50a8bd416d3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmUlMjBibHVlcHJpbnRzJTIwZW5naW5lZXJ8ZW58MXx8fHwxNzcxOTcyODk0fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Contact us"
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
          <h1 className="text-5xl md:text-6xl font-bold mb-6">{t('contact.hero.subtitle')}</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
           {t('contact.hero.texttitle')}
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="flex gap-2 mb-4">
                <div className="w-2 h-2 bg-primary"></div>
                <div className="w-2 h-2 bg-primary/60"></div>
              </div>
              <h2 className="text-4xl font-bold text-accent mb-6"> {t('contact.form.title')}</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Fill out the form below and our team will get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm uppercase tracking-wider text-accent mb-2">
                    {t('contact.form.name')} *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-secondary border-2 border-transparent focus:border-primary outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm uppercase tracking-wider text-accent mb-2">
                    {t('contact.form.email')} *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-secondary border-2 border-transparent focus:border-primary outline-none transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm uppercase tracking-wider text-accent mb-2">
                       {t('contact.form.phone')} *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-secondary border-2 border-transparent focus:border-primary outline-none transition-colors"
                      placeholder="+974 xxxx xxxx"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm uppercase tracking-wider text-accent mb-2">
                      {t('contact.form.clientcompany')}
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-secondary border-2 border-transparent focus:border-primary outline-none transition-colors"
                      placeholder="Your company"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm uppercase tracking-wider text-accent mb-2">
                    {t('contact.form.subject')} 
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-secondary border-2 border-transparent focus:border-primary outline-none transition-colors"
                  >
                    <option value="">Select a service</option>
                    <option value="construction">General Construction</option>
                    <option value="project-management">Project Management</option>
                    <option value="materials">Building Materials Trading</option>
                    <option value="civil">Civil Engineering</option>
                    <option value="mep">MEP Services</option>
                    <option value="maintenance">Maintenance Services</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm uppercase tracking-wider text-accent mb-2">
                  {t('contact.form.message')} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-secondary border-2 border-transparent focus:border-primary outline-none transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full md:w-auto px-8 py-4 bg-primary hover:bg-primary/90 text-white uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                >
                  {t('contact.form.submit')}
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <div className="bg-secondary p-8 mb-8">
                <h3 className="text-2xl font-bold text-accent mb-6"> {t('contact.info.title')} </h3>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="w-12 h-12 bg-primary flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-accent mb-1">{info.title}</h4>
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-muted-foreground">{detail}</p>
                        ))}
                        <p className="text-sm text-muted-foreground mt-1">{info.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Contact */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-accent mb-6">Quick Contact</h3>
                {departments.map((dept, index) => (
                  <div key={index} className="bg-white border-l-4 border-primary p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <dept.icon className="w-5 h-5 text-primary" />
                      <h4 className="font-bold text-accent">{dept.title}</h4>
                    </div>
                    <p className="text-muted-foreground mb-1">
                      <span className="text-accent">Email:</span> {dept.email}
                    </p>
                    <p className="text-muted-foreground">
                      <span className="text-accent">Phone:</span> {dept.phone}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex gap-2 justify-center mb-4">
              <div className="w-2 h-2 bg-primary"></div>
              <div className="w-2 h-2 bg-primary/60"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-accent mb-4"> {t('contact.info.visit')} </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('contact.info.address')}
            </p>
          </div>

          {/* Map Placeholder */}
          <div className="bg-white h-[400px] flex items-center justify-center border-4 border-accent/20">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-accent mb-2">{t('contact.info.address')}</h3>
              <p className="text-muted-foreground"></p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          {t('contact.info.ready')}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {t('contact.info.team')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+97412345678"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-gray-100 text-accent uppercase tracking-wider transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <a
              href="mailto:info@rocksolid.qa"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white hover:bg-white hover:text-accent text-white uppercase tracking-wider transition-colors"
            >
              <Mail className="w-5 h-5" />
              Email Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}