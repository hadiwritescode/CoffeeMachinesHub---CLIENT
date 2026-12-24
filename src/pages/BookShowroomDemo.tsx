import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, MessageCircle } from 'lucide-react';
import { useSeo, breadcrumbLd, faqLd } from '../utils/seo';
import { BRANCH_MAPS } from '../data/branchMaps';
import { PHASE1_PAGES, DEMO_FAQS, PHONE_DISPLAY, HOURS, EMAIL } from '../data/phase1Pages';

const PAGE = PHASE1_PAGES.demo;
const field = 'w-full bg-white border border-nomad-black/10 rounded-xl px-4 py-3 text-sm text-nomad-black focus:outline-none focus:border-nomad-gold';
const label = 'block text-[11px] font-bold uppercase tracking-[0.2em] text-nomad-black/60 mb-2';
const chip = (on: boolean) => 'px-4 py-2.5 rounded-full text-xs md:text-sm font-semibold border ' + (on ? 'bg-nomad-gold border-nomad-gold text-white' : 'bg-white border-nomad-black/10 text-nomad-black');
const SLOTS = ['Morning (11 AM – 2 PM)', 'Afternoon (2 PM – 6 PM)', 'Evening (6 PM – 11 PM)'];
const CAFE_TYPES = ['Kiosk / takeaway', 'Café', 'Restaurant', 'Hotel', 'Office'];
const EQUIPMENT = ['Commercial espresso machine', 'Commercial grinder', 'Pre-owned machine', 'Full café setup'];

const BookShowroomDemo: React.FC = () => {
  const [showroom, setShowroom] = useState('Lahore Showroom');
  const [name, setName] = useState('');
  const [day, setDay] = useState('');
  const [slot, setSlot] = useState(SLOTS[0]);
  const [cafeType, setCafeType] = useState(CAFE_TYPES[1]);
  const [equipment, setEquipment] = useState(EQUIPMENT[0]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Book a showroom demo', path: PAGE.path }];
  useSeo({ title: PAGE.title, description: PAGE.description, path: PAGE.path, jsonLd: [breadcrumbLd(crumbs), faqLd(DEMO_FAQS)] });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { setError('Please enter your name.'); return; }
    setError('');
    const lines = [
      'Hello Coffee Machines Hub, I would like to book a showroom demo.',
      '',
      'Name: ' + name.trim(),
      'Showroom: ' + showroom,
      'Preferred day: ' + (day || 'Flexible'),
      'Preferred time: ' + slot,
      'Café type: ' + cafeType,
      'Equipment of interest: ' + equipment,
    ];
    if (note.trim()) lines.push('Note: ' + note.trim());
    lines.push('', 'Ref: book-showroom-demo | Demo');
    window.open('https://wa.me/923104811011?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="animate-fade-in bg-nomad-paper min-h-screen">
      <div className="bg-nomad-black text-white pt-32 pb-16 md:pt-40">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <p className="font-sans text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4">Lahore Showroom and Islamabad Showroom</p>
          <h1 className="font-serif font-bold text-4xl md:text-6xl leading-[0.95] mb-6">{PAGE.h1}</h1>
          <p className="text-white/80 text-base md:text-xl max-w-3xl leading-relaxed">{PAGE.intro}</p>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-5xl py-16 space-y-12">
        <section className="grid md:grid-cols-2 gap-6">
          {BRANCH_MAPS.map((b) => (
            <div key={b.name} className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="font-serif font-bold text-2xl text-nomad-black mb-2">{b.name}</h2>
              <p className="text-gray-600 flex gap-2 text-sm mb-2"><MapPin size={16} className="text-nomad-gold shrink-0 mt-0.5" />{b.address}</p>
              <p className="text-gray-600 text-sm mb-3">{HOURS}</p>
              <a href={b.mapUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold uppercase tracking-widest text-nomad-gold border-b border-nomad-gold pb-1">Open Google Maps</a>
            </div>
          ))}
        </section>

        <form onSubmit={onSubmit} noValidate className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-6 md:p-10 space-y-6">
          <div>
            <label htmlFor="demo-name" className={label}>Name *</label>
            <input id="demo-name" value={name} onChange={(e) => setName(e.target.value)} className={field} placeholder="Your name" />
          </div>
          <fieldset>
            <legend className={label}>Showroom</legend>
            <div className="flex flex-wrap gap-2">
              {['Lahore Showroom', 'Islamabad Showroom'].map((s) => (
                <button key={s} type="button" aria-pressed={showroom === s} onClick={() => setShowroom(s)} className={chip(showroom === s)}>{s}</button>
              ))}
            </div>
          </fieldset>
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="demo-day" className={label}>Preferred day</label>
              <input id="demo-day" type="date" value={day} onChange={(e) => setDay(e.target.value)} className={field} />
            </div>
            <div>
              <span className={label}>Preferred time</span>
              <div className="flex flex-wrap gap-2">
                {SLOTS.map((s) => (
                  <button key={s} type="button" aria-pressed={slot === s} onClick={() => setSlot(s)} className={chip(slot === s)}>{s}</button>
                ))}
              </div>
            </div>
          </div>
          <fieldset>
            <legend className={label}>Café type</legend>
            <div className="flex flex-wrap gap-2">
              {CAFE_TYPES.map((s) => (
                <button key={s} type="button" aria-pressed={cafeType === s} onClick={() => setCafeType(s)} className={chip(cafeType === s)}>{s}</button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className={label}>Equipment of interest</legend>
            <div className="flex flex-wrap gap-2">
              {EQUIPMENT.map((s) => (
                <button key={s} type="button" aria-pressed={equipment === s} onClick={() => setEquipment(s)} className={chip(equipment === s)}>{s}</button>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="demo-note" className={label}>Note (optional)</label>
            <textarea id="demo-note" value={note} onChange={(e) => setNote(e.target.value)} rows={3} className={field} placeholder="Daily cups, shortlisted models or questions" />
          </div>
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button type="submit" className="inline-flex items-center gap-2 bg-nomad-black text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-nomad-gold">
            <MessageCircle size={16} /> Send demo request on WhatsApp
          </button>
          <p className="text-xs text-nomad-black/60">WhatsApp / phone {PHONE_DISPLAY} · {EMAIL} · {HOURS}</p>
        </form>

        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-6">Questions</h2>
          {DEMO_FAQS.map((f) => (
            <div key={f.question} className="border-b border-nomad-black/10 pb-5 mb-5">
              <h3 className="text-lg font-serif font-bold text-nomad-black mb-2">{f.question}</h3>
              <p className="text-gray-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
          <p className="text-gray-600">Need a machine recommendation first? Try the <Link to="/cafe-setup-matcher" className="text-nomad-gold underline">café setup matcher</Link> or review <Link to="/cafe-setup-packages" className="text-nomad-gold underline">café setup packages</Link>.</p>
        </section>
      </div>
    </div>
  );
};

export default BookShowroomDemo;
