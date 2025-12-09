
import React, { useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  type?: 'website' | 'article' | 'product' | 'profile';
  image?: string;
  path?: string;
  schema?: Record<string, any>;
}

const SEOHead: React.FC<SEOHeadProps> = ({ 
  title, 
  description, 
  keywords, 
  image = 'https://yoogoo-yogurt.com/og-image.jpg', 
  type = 'website',
  path = '',
  schema
}) => {
  const { t, language } = useLanguage();

  const siteTitle = title ? `${title} | Yoogoo Yogurt` : t('app.title');
  const metaDescription = description || t('app.description');
  const metaKeywords = keywords || t('app.keywords');
  const canonicalUrl = `https://www.yoogoo-yogurt.com.my${path}`;

  useEffect(() => {
    // Update Title
    document.title = siteTitle;

    // Helper to update meta tags
    const updateMeta = (name: string, content: string, attribute = 'name') => {
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Helper to update link tags (canonical)
    const updateLink = (rel: string, href: string) => {
        let element = document.querySelector(`link[rel="${rel}"]`);
        if (!element) {
            element = document.createElement('link');
            element.setAttribute('rel', rel);
            document.head.appendChild(element);
        }
        element.setAttribute('href', href);
    }

    // Standard Meta
    updateMeta('description', metaDescription);
    updateMeta('keywords', metaKeywords);
    
    // OG Tags
    updateMeta('og:title', siteTitle, 'property');
    updateMeta('og:description', metaDescription, 'property');
    updateMeta('og:image', image, 'property');
    updateMeta('og:type', type, 'property');
    updateMeta('og:url', canonicalUrl, 'property');
    updateMeta('og:locale', language === 'en' ? 'en_MY' : 'ms_MY', 'property');

    // Canonical
    updateLink('canonical', canonicalUrl);
    
    // Alternate Language Links (Hreflang)
    const updateHreflang = (lang: string, url: string) => {
         let el = document.querySelector(`link[rel="alternate"][hreflang="${lang}"]`);
         if (!el) {
             el = document.createElement('link');
             el.setAttribute('rel', 'alternate');
             el.setAttribute('hreflang', lang);
             document.head.appendChild(el);
         }
         el.setAttribute('href', url);
    }
    // In a real app with routing, you'd map these to the actual URL structure
    updateHreflang('en-my', `https://www.yoogoo-yogurt.com.my/en${path}`);
    updateHreflang('ms-my', `https://www.yoogoo-yogurt.com.my/ms${path}`);

  }, [siteTitle, metaDescription, metaKeywords, image, type, canonicalUrl, language, path]);

  // Handle Structured Data (JSON-LD)
  useEffect(() => {
    if (!schema) return;

    const scriptId = 'json-ld-data';
    let script = document.getElementById(scriptId);
    
    if (!script) {
        script = document.createElement('script');
        script.id = scriptId;
        script.setAttribute('type', 'application/ld+json');
        document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(schema);

    return () => {
        // Cleanup if needed, though usually overwriting is fine
    };
  }, [schema]);

  return null;
};

export default SEOHead;
