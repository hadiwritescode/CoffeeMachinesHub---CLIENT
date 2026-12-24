import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { useSeo, breadcrumbLd, faqLd } from '../utils/seo';
import { PHASE1_PAGES, BOOKING_FAQS, PHONE_DISPLAY, HOURS } from '../data/phase1Pages';

const PAGE = PHASE1_PAGES.booking;
const field = 'w-full bg-white border border-nomad-black/10 rounded-xl px-4 py-3 text-sm text-nomad-black focus:outline-none focus:border-nomad-gold';
const label = 'block text-[11px] font-bold uppercase tracking-[0.2em] text-nomad-black/60 mb-2';
const chip = (on: boolean) => 'px-4 py-2.5 rounded-full text-xs md:text-sm font-semibold border ' + (on ? 'bg-nomad-gold border-nomad-gold text-white' : 'bg-white border-nomad-black/10 text-nomad-black');

const CoffeeMachineServiceBooking: React.FC = () => {
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [groups, setGroups] = useState('2');
  const [issue, setIssue] = useState('');
  const [city, setCity] = useState('Lahore');
  const [day, setDay] = useState('');
  const [mode, setMode] = useState('On-site visit');
  const [error, setError] = useState('');

  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: 'Service booking', path: PAGE.path }];
  useSeo({
    title: PAGE.title,
    description: PAGE.description,
    path: PAGE.path,
    jsonLd: [
      breadcrumbLd(crumbs),
      faqLd(BOOKING_FAQS),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: PAGE.h1,
        serviceType: 'Commercial coffee machine repair and servicing',
        provider: { '@type': 'Store', name: 'Coffee Machines Hub', url: 'https://www.coffeemachineshub.com/' },
        areaServed: ['Lahore', 'Islamabad', 'Rawalpindi', 'Pakistan'],
        telephone: '+923104811011',
      },
    ],
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brand.trim() || !issue.trim()) { setError('Please enter the machine brand and the issue.'); return; }
    setError('');
    const lines = [
      'Hello Coffee Machines Hub, I need commercial coffee machine service.',
      '',
      'Brand: ' + brand.trim(),
      'Model: ' + (model.trim() || 'To confirm'),
      'Group count: ' + groups,
      'Issue: ' + issue.trim(),
      'City: ' + city,
      'Preferred day: ' + (day || 'Flexible'),
      'Visit type: ' + mode,
      '',
      'Ref: coffee-machine-service-booking | Service',
    ];
    window.open('https://wa.me/923104811011?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="animate-fade-in bg-nomad-paper min-h-screen">
      <div className="bg-nomad-black text-white pt-32 pb-16 md:pt-40">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <p className="font-sans text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4">Technician request</p>
          <h1 className="font-serif font-bold text-4xl md:text-6xl leading-[0.95] mb-6">{PAGE.h1}</h1>
          <p className="text-white/80 text-base md:text-xl max-w-3xl leading-relaxed">{PAGE.intro}</p>
        </div>
      </div>
      <div className="container mx-auto px-6 md:px-12 max-w-5xl py-16 space-y-12">
        <form onSubmit={onSubmit} noValidate className="bg-white rounded-[2rem] border border-gray-100 p-6 md:p-10 space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="svc-brand" className={label}>Machine brand *</label>
              <input id="svc-brand" value={brand} onChange={(e) => setBrand(e.target.value)} className={field} />
            </div>
            <div>
              <label htmlFor="svc-model" className={label}>Model</label>
              <input id="svc-model" value={model} onChange={(e) => setModel(e.target.value)} className={field} />
            </div>
          </div>
          <fieldset>
            <legend className={label}>Group count</legend>
            <div className="flex flex-wrap gap-2">
              {['1', '2', '3', 'Super-automatic'].map((g) => (
                <button key={g} type="button" className={chip(groups === g)} onClick={() => setGroups(g)}>{g}</button>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="svc-issue" className={label}>Issue *</label>
            <textarea id="svc-issue" value={issue} onChange={(e) => setIssue(e.target.value)} rows={3} className={field} placeholder="What the machine is doing" />
          </div>
          <fieldset>
            <legend className={label}>City</legend>
            <div className="flex flex-wrap gap-2">
              {['Lahore', 'Islamabad', 'Rawalpindi', 'Karachi', 'Other city'].map((c) => (
                <button key={c} type="button" className={chip(city === c)} onClick={() => setCity(c)}>{c}</button>
              ))}
            </div>
          </fieldset>
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="svc-day" className={label}>Preferred day</label>
              <input id="svc-day" type="date" value={day} onChange={(e) => setDay(e.target.value)} className={field} />
            </div>
            <fieldset>
              <legend className={label}>Pickup or on-site</legend>
              <div className="flex flex-wrap gap-2">
                {['On-site visit', 'Workshop / pickup'].map((m) => (
                  <button key={m} type="button" className={chip(mode === m)} onClick={() => setMode(m)}>{m}</button>
                ))}
              </div>
            </fieldset>
          </div>
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button type="submit" className="inline-flex items-center gap-2 bg-nomad-black text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-nomad-gold">
            <MessageCircle size={16} /> Send service request on WhatsApp
          </button>
          <p className="text-xs text-nomad-black/60">{PHONE_DISPLAY} · {HOURS}</p>
        </form>
        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-6">Questions</h2>
          {BOOKING_FAQS.map((f) => (
            <div key={f.question} className="border-b border-nomad-black/10 pb-5 mb-5">
              <h3 className="text-lg font-serif font-bold text-nomad-black mb-2">{f.question}</h3>
              <p className="text-gray-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
          <p className="text-gray-600">See <Link to="/espresso-machine-repair-lahore" className="text-nomad-gold underline">Lahore repair</Link>, <Link to="/espresso-machine-repair-islamabad" className="text-nomad-gold underline">Islamabad repair</Link> and <Link to="/warranty" className="text-nomad-gold underline">warranty terms</Link>.</p>
        </section>
      </div>
    </div>
  );
};

export default CoffeeMachineServiceBooking;
