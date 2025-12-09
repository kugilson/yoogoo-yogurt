
import React from 'react';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SEOHead from './SEOHead';
import { formatPhone } from '../utils/localization';

const About: React.FC = () => {
  const { t } = useLanguage();

  const locations = [
    "Lot F20, AEON Mall, Jln Akuatik 13/64, Seksyen 13, 40100 Shah Alam, Selangor",
    "10, Jln Utama 3/3, 85000 Segamat District, Johor",
    "LOT F29 1, Persiaran Batu Nilam, 1, KS 6, Bandar Bukit Tinggi 2, 41200 Klang, Selangor",
    "257, Jalan Kiambang 10, Bandar Indahpura, 81000 Kulai, Johor Darul Ta'zim",
    "23, Jalan Austin Heights 7/8, Taman Mount Austin, 81100 Johor Bahru, Johor Darul Ta'zim"
  ];

  // Local Business Schema for Google Maps/Search
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "DessertShop",
    "name": "Yoogoo Yogurt Malaysia",
    "image": "https://images.unsplash.com/photo-1543362906-ac1b452601e0?w=800&auto=format&fit=crop&q=80",
    "telephone": "+60189734626",
    "email": "hello@yoogooyogurt.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Lot F20, AEON Mall, Jln Akuatik 13/64, Seksyen 13",
      "addressLocality": "Shah Alam",
      "addressRegion": "Selangor",
      "postalCode": "40100",
      "addressCountry": "MY"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 3.0733, 
      "longitude": 101.5492
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "10:00",
      "closes": "22:00"
    },
    "priceRange": "$$"
  };

  return (
    <div className="p-0 bg-white min-h-full">
      <SEOHead 
        title={t('about.title')} 
        description="Visit Yoogoo Yogurt in Malaysia. Fresh halal yogurt and croffles."
        path="/about"
        schema={localBusinessSchema}
      />

      {/* Hero */}
      <div className="relative h-64 bg-brand-100">
        <img 
          src="https://images.unsplash.com/photo-1543362906-ac1b452601e0?w=800&auto=format&fit=crop&q=80" 
          alt="Yoogoo Yogurt Store Interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
          <h2 className="text-3xl font-display font-bold text-white">{t('about.title')}</h2>
        </div>
      </div>

      <div className="p-6 space-y-8">
        <section>
          <h3 className="text-xl font-bold font-display text-gray-900 mb-3">{t('about.story_title')}</h3>
          <p className="text-gray-600 leading-relaxed">
            {t('about.story_text')}
          </p>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-bold font-display text-gray-900">{t('about.visit_us')}</h3>
          
          <div className="bg-brand-50 p-4 rounded-2xl flex items-start space-x-4">
            <div className="bg-white p-2 rounded-full text-brand-600 flex-shrink-0">
              <MapPin size={20} />
            </div>
            <div className="w-full">
              <p className="font-bold text-gray-900 mb-3">{t('about.flagship')}s</p>
              <div className="space-y-4">
                {locations.map((loc, idx) => (
                  <div key={idx} className="border-b border-brand-200 last:border-0 pb-3 last:pb-0">
                    <address className="text-sm text-gray-600 not-italic mb-1 leading-relaxed">
                      {loc}
                    </address>
                    <a 
                      href={`https://maps.google.com/?q=${encodeURIComponent(loc)}`} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-xs text-brand-600 font-bold inline-block hover:underline"
                    >
                      View on Google Maps
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

           <div className="bg-brand-50 p-4 rounded-2xl flex items-start space-x-4">
            <div className="bg-white p-2 rounded-full text-brand-600">
              <Clock size={20} />
            </div>
            <div>
              <p className="font-bold text-gray-900">{t('about.opening_hours')}</p>
              <p className="text-sm text-gray-600">
                {t('about.hours_text')}
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4 pt-4 border-t border-gray-100">
          <h3 className="text-xl font-bold font-display text-gray-900">{t('about.contact')}</h3>
          <a href="tel:+60189734626" className="flex items-center space-x-3 text-gray-600 hover:text-brand-600">
            <Phone size={18} />
            <span>{formatPhone('018-973 4626')}</span>
          </a>
          <a href="mailto:hello@yoogooyogurt.com" className="flex items-center space-x-3 text-gray-600 hover:text-brand-600">
            <Mail size={18} />
            <span>hello@yoogooyogurt.com</span>
          </a>
        </section>
      </div>
    </div>
  );
};

export default About;
