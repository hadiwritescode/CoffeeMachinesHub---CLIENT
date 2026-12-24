import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { useSeo, breadcrumbLd, faqLd } from '../utils/seo';
import { PHASE2_PAGES, GUIDES_FAQS, CARE_SECTIONS } from '../data/phase2Pages';

const PAGE = PHASE2_PAGES.guides;

const BaristaCareGuides: React.FC = () => {
  const [lang, setLang] = useState<'en' | 'ur'>('en');
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Barista care guides', path: PAGE.path }];
  useSeo({ title: PAGE.title, description: PAGE.description, path: PAGE.path, jsonLd: [breadcrumbLd(crumbs), faqLd(GUIDES_FAQS)] });
  const ur = lang === 'ur';

  return (
    <div className="animate-fade-in bg-nomad-paper min-h-screen" dir={ur ? 'rtl' : 'ltr'} lang={ur ? 'ur' : 'en-PK'}>
      <div className="bg-nomad-black text-white pt-32 pb-16 md:pt-40">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <p className={'text-nomad-gold mb-6 ' + (ur ? 'font-urdu text-sm' : 'font-sans text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase')}>{ur ? 'کیفے بار کی دیکھ بھال' : 'Commercial café workflows'}</p>
          <h1
            className={'font-bold mb-8 ' + (ur ? 'font-urdu text-3xl md:text-5xl' : 'font-serif text-4xl md:text-6xl leading-[0.95]')}
            style={ur ? { lineHeight: 2 } : undefined}
          >{ur ? 'باریستا کیئر اور خرابی تلاش گائیڈز، انگریزی اور اردو' : PAGE.h1}</h1>
          <p
            className={'text-white/80 text-base md:text-xl max-w-3xl ' + (ur ? 'font-urdu' : 'leading-relaxed')}
            style={ur ? { lineHeight: 2.15 } : undefined}
          >
            {ur
              ? 'روزانہ بیک فلش، گرائنڈر برز، اسٹیم وانڈ اور فوری خرابی تلاش کے عملی مراحل۔ انگریزی یا اردو منتخب کریں، پھر ضرورت ہو تو ٹیکنیشن بک کریں یا اسپیئر پارٹس تلاش کریں۔'
              : PAGE.intro}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-5xl py-16 space-y-12">
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => setLang('en')} className={'px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest border ' + (!ur ? 'bg-nomad-black text-white border-nomad-black' : 'bg-white border-nomad-black/10')}>English</button>
          <button type="button" onClick={() => setLang('ur')} className={'px-5 py-2.5 rounded-full text-sm font-bold border font-urdu ' + (ur ? 'bg-nomad-black text-white border-nomad-black' : 'bg-white border-nomad-black/10')}>اردو</button>
        </div>

        <nav aria-label={ur ? 'سیکشن' : 'Guide sections'} className="bg-white rounded-2xl border border-gray-100 p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-nomad-gold mb-3">{ur ? 'اس گائیڈ میں' : 'In this guide'}</p>
          <ol className={'space-y-2 ' + (ur ? 'font-urdu' : '')} style={ur ? { lineHeight: 2 } : undefined}>
            {CARE_SECTIONS.map((section) => (
              <li key={section.id}><a href={'#' + section.id} className="text-nomad-black hover:text-nomad-gold">{ur ? section.ur.title : section.en.title}</a></li>
            ))}
          </ol>
        </nav>

        {CARE_SECTIONS.map((section) => {
          const copy = ur ? section.ur : section.en;
          return (
            <section key={section.id} id={section.id} className="bg-white rounded-[2rem] border border-gray-100 p-6 md:p-10">
              <h2
                className={'font-bold text-nomad-black mb-4 ' + (ur ? 'font-urdu text-2xl md:text-3xl' : 'font-serif text-2xl md:text-4xl')}
                style={ur ? { lineHeight: 1.9 } : undefined}
              >{copy.title}</h2>
              <p className={'text-gray-600 mb-6 ' + (ur ? 'font-urdu' : 'leading-relaxed')} style={ur ? { lineHeight: 2.1 } : undefined}>{copy.intro}</p>
              <ol className={'space-y-3 list-decimal ' + (ur ? 'pr-5 font-urdu' : 'pl-5')}>
                {copy.steps.map((step) => (
                  <li key={step} className={'text-gray-700 ' + (ur ? '' : 'leading-relaxed')} style={ur ? { lineHeight: 2.1 } : undefined}>{step}</li>
                ))}
              </ol>
            </section>
          );
        })}

        <section className="bg-nomad-black text-white rounded-[2rem] p-6 md:p-10 space-y-4">
          <h2 className={'font-bold text-2xl md:text-3xl ' + (ur ? 'font-urdu' : 'font-serif')}>{ur ? 'اگلا قدم' : 'Next step for the bar'}</h2>
          <p className={'text-white/80 leading-relaxed ' + (ur ? 'font-urdu' : '')}>
            {ur
              ? 'اگر صفائی کے بعد بھی خرابی رہے تو ٹیکنیشن بک کریں، اسپیئر پارٹس تلاش کریں، یا واٹس ایپ پر میسج کریں۔'
              : 'If a fault stays after cleaning, book a technician, find spare parts, or message the team on WhatsApp.'}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/coffee-machine-service-booking" className="inline-flex items-center px-5 py-3 rounded-full bg-nomad-gold text-white text-xs font-bold uppercase tracking-widest">{ur ? 'ٹیکنیشن بک کریں' : 'Book a technician'}</Link>
            <Link to="/spare-parts-finder" className="inline-flex items-center px-5 py-3 rounded-full border border-white/20 text-xs font-bold uppercase tracking-widest">{ur ? 'اسپیئر پارٹس' : 'Spare parts finder'}</Link>
            <a href={'https://wa.me/923104811011?text=' + encodeURIComponent('Hello Coffee Machines Hub, I need barista care or troubleshooting help for a commercial machine.\n\nRef: barista-care-guides | Service')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-green-600 text-xs font-bold uppercase tracking-widest"><MessageCircle size={16} /> WhatsApp +92 310 4811011</a>
          </div>
        </section>

        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-6">Questions</h2>
          {GUIDES_FAQS.map((f) => (
            <div key={f.question} className="border-b border-nomad-black/10 pb-5 mb-5">
              <h3 className="text-lg font-serif font-bold text-nomad-black mb-2">{f.question}</h3>
              <p className="text-gray-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default BaristaCareGuides;
