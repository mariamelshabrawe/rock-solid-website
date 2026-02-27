
import React from "react";
import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import { Menu, X, Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import logoImage from '../../assets/IMG_3940.jpg';

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/services', label: t('nav.services') },
    { path: '/projects', label: t('nav.projects') },
    { path: '/contact', label: t('nav.contact') },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-4">
              <img src={logoImage} alt="Rock Solid Logo" className="h-20 w-auto" />
              <div className={`flex flex-col ${language === 'ar' ? 'items-end' : 'items-start'}`}>
                {language === 'en' ? (
                  <>
                    <span className="text-4xl font-bold text-accent leading-tight">Rock Solid</span>
                    <span className="text-s text-muted-foreground uppercase tracking-wider">Construction & Trading</span>
                  </>
                ) : (
                  <>
                    <span className="text-4xl font-bold text-accent leading-tight">روك سوليد</span>
                    <span className="text-s text-muted-foreground uppercase tracking-wider">للتجارة والمقاولات</span>
                  </>
                )}
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm uppercase tracking-wider transition-colors ${
                    isActive(item.path)
                      ? 'text-primary font-semibold'
                      : 'text-foreground hover:text-primary'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Language Switcher */}
              <div className="flex items-center gap-2 border-l border-gray-300 pl-6">
                <button
                  onClick={() => setLanguage('en')}
                  className={`text-sm uppercase tracking-wider transition-colors ${
                    language === 'en'
                      ? 'text-primary font-bold'
                      : 'text-muted-foreground hover:text-primary'
                  }`}
                >
                  EN
                </button>
                <span className="text-muted-foreground">|</span>
                <button
                  onClick={() => setLanguage('ar')}
                  className={`text-sm uppercase tracking-wider transition-colors ${
                    language === 'ar'
                      ? 'text-primary font-bold'
                      : 'text-muted-foreground hover:text-primary'
                  }`}
                >
                  AR
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-foreground hover:text-primary"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block py-2 text-sm uppercase tracking-wider ${
                    isActive(item.path)
                      ? 'text-primary font-semibold'
                      : 'text-foreground hover:text-primary'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Mobile Language Switcher */}
              <div className="flex items-center gap-3 pt-3 border-t border-gray-200">
                <button
                  onClick={() => {
                    setLanguage('en');
                    setMobileMenuOpen(false);
                  }}
                  className={`text-sm uppercase tracking-wider transition-colors ${
                    language === 'en'
                      ? 'text-primary font-bold'
                      : 'text-muted-foreground hover:text-primary'
                  }`}
                >
                  EN
                </button>
                <span className="text-muted-foreground">|</span>
                <button
                  onClick={() => {
                    setLanguage('ar');
                    setMobileMenuOpen(false);
                  }}
                  className={`text-sm uppercase tracking-wider transition-colors ${
                    language === 'ar'
                      ? 'text-primary font-bold'
                      : 'text-muted-foreground hover:text-primary'
                  }`}
                >
                  AR
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-accent text-accent-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={logoImage} alt="Rock Solid Logo" className="h-12 w-auto brightness-0 invert" />
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                {t('footer.tagline')}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white mb-4 uppercase tracking-wider text-sm">{t('footer.quickLinks')}</h4>
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="text-sm text-gray-400 hover:text-primary transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white mb-4 uppercase tracking-wider text-sm">{t('footer.services')}</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>{t('footer.service1')}</li>
                <li>{t('footer.service2')}</li>
                <li>{t('footer.service3')}</li>
                <li>{t('footer.service4')}</li>
                <li>{t('footer.service5')}</li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-white mb-4 uppercase tracking-wider text-sm">{t('footer.contact')}</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-gray-400">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                  <span>{t('contact.info.address')}</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-400">
                  <Phone className="w-4 h-4 flex-shrink-0 text-primary" />
                  <span>{t('contact.info.phone')}</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-400">
                  <Mail className="w-4 h-4 flex-shrink-0 text-primary" />
                  <span>{t('contact.info.email')}</span>
                </li>
              </ul>

              {/* Social Media */}
              <div className="flex gap-3 mt-6">
                <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-primary flex items-center justify-center transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-primary flex items-center justify-center transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-primary flex items-center justify-center transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-primary flex items-center justify-center transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} {t('footer.copyright')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}