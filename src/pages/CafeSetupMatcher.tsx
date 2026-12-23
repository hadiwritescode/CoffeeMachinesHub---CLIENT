import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useSeo, breadcrumbLd, faqLd } from '../utils/seo';
import { PHASE1_PAGES, MATCHER_FAQS, MATCHER_OVERVIEW, matchCafeSetup, productBadge } from '../data/phase1Pages';
import { isPreOwnedProduct, productPath } from '../data/productContent';

const PAGE = PHASE1_PAGES.matcher;
const chip = (on: boolean) => 'px-4 py-2.5 rounded-full text-xs md:text-sm font-semibold border ' + (on ? 'bg-nomad-gold border-nomad-gold text-white' : 'bg-white border-nomad-black/10 text-nomad-black');

const STEPS = [
  { key: 'volume', label: 'Daily cup volume', options: [{ id: 'low', label: 'Under 80 cups' }, { id: 'mid', label: '80–250 cups' }, { id: 'high', label: '250+ cups' }] },
  { key: 'format', label: 'Space / format', options: [{ id: 'kiosk', label: 'Kiosk' }, { id: 'cafe', label: 'Café' }, { id: 'restaurant', label: 'Restaurant' }, { id: 'office', label: 'Office' }] },
  { key: 'condition', label: 'Condition preference', options: [{ id: 'new', label: 'New machines' }, { id: 'preowned', label: 'Pre-owned' }, { id: 'either', label: 'Either' }] },
  { key: 'grinder', label: 'Grinder capacity', options: [{ id: '73', label: '73mm burrs' }, { id: '83', label: '83mm burrs' }, { id: 'any', label: 'Recommend for me' }] },
] as const;

const CafeSetupMatcher: React.FC = () => {
  const { products } = useStore();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ volume: 'mid', format: 'cafe', condition: 'either', grinder: 'any' });
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Café setup matcher', path: PAGE.path }];
  useSeo({ title: PAGE.title, description: PAGE.description, path: PAGE.path, jsonLd: [breadcrumbLd(crumbs), faqLd(MATCHER_FAQS)] });

  const match = useMemo(() => matchCafeSetup(products, answers), [products, answers]);
  const current = STEPS[step];
  const done = step >= STEPS.length;

  const wa = () => {
    const machine = match.machine ? match.machine.title + (isPreOwnedProduct(match.machine) ? ' (Pre-Owned)' : '') : 'machine to confirm';
    const grinder = match.grinder ? match.grinder.title : 'grinder to confirm';
    const text = `Hello Coffee Machines Hub, I used the café setup matcher.\nDaily volume: ${answers.volume}\nFormat: ${answers.format}\nCondition: ${answers.condition}\nGrinder: ${answers.grinder}\nRecommended machine: ${machine}\nRecommended grinder: ${grinder}\n\nPlease share a written quote.\n\nRef: cafe-setup-matcher | Quote`;
    window.open('https://wa.me/923104811011?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="animate-fade-in bg-nomad-paper min-h-screen">
      <div className="bg-nomad-black text-white pt-32 pb-16 md:pt-40">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <p className="font-sans text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4">Which coffee machine for your café</p>
          <h1 className="font-serif font-bold text-4xl md:text-6xl leading-[0.95] mb-6">{PAGE.h1}</h1>
          <p className="text-white/80 text-base md:text-xl max-w-3xl leading-relaxed">{PAGE.intro}</p>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-5xl py-16 space-y-12">
        <section className="bg-white rounded-[2rem] border border-gray-100 p-6 md:p-10">
          {!done ? (
            <>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-nomad-gold mb-3">Step {step + 1} of {STEPS.length}</p>
              <h2 className="font-serif text-3xl font-bold text-nomad-black mb-6">{current.label}</h2>
              <div className="flex flex-wrap gap-2 mb-8">
                {current.options.map((o) => (
                  <button key={o.id} type="button" className={chip(answers[current.key] === o.id)} onClick={() => setAnswers((a) => ({ ...a, [current.key]: o.id }))}>{o.label}</button>
                ))}
              </div>
              <div className="flex gap-3">
                {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="px-5 py-3 rounded-full border border-nomad-black/10 text-xs font-bold uppercase tracking-widest">Back</button>}
                <button type="button" onClick={() => setStep(step + 1)} className="px-5 py-3 rounded-full bg-nomad-black text-white text-xs font-bold uppercase tracking-widest">{step === STEPS.length - 1 ? 'See recommendation' : 'Next'}</button>
              </div>
            </>
          ) : (
            <div className="space-y-6">
              <h2 className="font-serif text-3xl font-bold text-nomad-black">Recommended pairing</h2>
              <p className="text-gray-600">Suggested group size: {match.groups}-group. Suggested grinder: {match.wantBurr ? match.wantBurr + 'mm' : 'on-demand commercial'} burrs.</p>
              <div className="grid md:grid-cols-2 gap-6">
                {[match.machine, match.grinder].map((p) => p && (
                  <div key={p.id} className="border border-nomad-black/10 rounded-2xl p-5">
                    <img src={p.image} alt={p.title} className="w-full h-48 object-contain bg-nomad-paper rounded-xl mb-4" />
                    <h3 className="font-serif font-bold text-xl text-nomad-black mb-2">{p.title}{isPreOwnedProduct(p) ? ' · Pre-Owned' : ''}</h3>
                    <p className="text-xs font-bold uppercase tracking-widest text-nomad-gold mb-3">{productBadge(p)}</p>
                    <Link to={productPath(p)} className="text-sm text-nomad-gold underline">View listing</Link>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={wa} className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest"><MessageCircle size={16} /> WhatsApp this setup</button>
                <Link to="/book-showroom-demo" className="inline-flex items-center px-6 py-3 rounded-full border border-nomad-black/10 text-xs font-bold uppercase tracking-widest">Book a showroom demo</Link>
                <button type="button" onClick={() => setStep(0)} className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest">Start again</button>
              </div>
            </div>
          )}
        </section>

        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-4">How the matcher recommends a setup</h2>
          <p className="text-gray-600 leading-relaxed mb-6">The matcher reads the live catalog on this site, including photographed pre-owned commercial espresso machines and commercial grinders with confirmed 73mm or 83mm burrs. Recommendations stay Price on Request. Pre-owned machines are labelled Pre-Owned.</p>
          <div className="grid md:grid-cols-3 gap-4">
            {MATCHER_OVERVIEW.map((item) => (
              <div key={item.title} className="bg-white rounded-2xl border border-gray-100 p-5">
                <h3 className="font-serif font-bold text-lg text-nomad-black mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-6">Questions</h2>
          {MATCHER_FAQS.map((f) => (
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

export default CafeSetupMatcher;
