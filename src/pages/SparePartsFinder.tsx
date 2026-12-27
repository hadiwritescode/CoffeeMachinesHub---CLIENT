import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useSeo, breadcrumbLd, faqLd } from '../utils/seo';
import { productPath } from '../data/productContent';
import {
  PHASE2_PAGES, PARTS_FAQS, catalogModels, sparesForModel, findLiveProducts, partsQuoteMessage,
  PARTS_CATEGORY_PATH, CLEANING_CATEGORY_PATH,
} from '../data/phase2Pages';
import type { FinderModel } from '../data/phase2Pages';

const PAGE = PHASE2_PAGES.parts;
const field = 'w-full bg-white border border-nomad-black/10 rounded-xl px-4 py-3 text-sm text-nomad-black focus:outline-none focus:border-nomad-gold';
const chip = (on: boolean) => 'px-4 py-2.5 rounded-full text-xs md:text-sm font-semibold border ' + (on ? 'bg-nomad-gold border-nomad-gold text-white' : 'bg-white border-nomad-black/10 text-nomad-black');

const SparePartsFinder: React.FC = () => {
  const { products } = useStore();
  const models = useMemo(() => catalogModels(products), [products]);
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<'all' | 'machine' | 'grinder'>('all');
  const [brand, setBrand] = useState('all');
  const [selectedId, setSelectedId] = useState('');
  const [picked, setPicked] = useState<string[]>([]);

  useEffect(() => {
    if (!selectedId && models[0]) setSelectedId(models[0].id);
  }, [models, selectedId]);

  const brands = useMemo(() => ['all', ...Array.from(new Set(models.map((m) => m.brand))).sort()], [models]);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return models.filter((m) => {
      if (kind !== 'all' && m.kind !== kind) return false;
      if (brand !== 'all' && m.brand !== brand) return false;
      if (!q) return true;
      return (m.title + ' ' + m.brand).toLowerCase().includes(q);
    });
  }, [models, query, kind, brand]);

  const selected: FinderModel | undefined = models.find((m) => m.id === selectedId) || filtered[0];
  const spares = sparesForModel(selected);

  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Spare parts finder', path: PAGE.path }];
  useSeo({ title: PAGE.title, description: PAGE.description, path: PAGE.path, jsonLd: [breadcrumbLd(crumbs), faqLd(PARTS_FAQS)] });

  const toggle = (id: string) => setPicked((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  const quote = () => {
    const names = spares.filter((s) => picked.includes(s.id)).map((s) => s.name);
    window.open('https://wa.me/923104811011?text=' + encodeURIComponent(partsQuoteMessage(selected, names)), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="animate-fade-in bg-nomad-paper min-h-screen">
      <div className="bg-nomad-black text-white pt-32 pb-16 md:pt-40">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <p className="font-sans text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4">Commercial spare parts Pakistan</p>
          <h1 className="font-serif font-bold text-4xl md:text-6xl leading-[0.95] mb-6">{PAGE.h1}</h1>
          <p className="text-white/80 text-base md:text-xl max-w-3xl leading-relaxed">{PAGE.intro}</p>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-5xl py-16 space-y-12">
        <section className="bg-white rounded-[2rem] border border-gray-100 p-6 md:p-10 space-y-6">
          <h2 className="font-serif text-3xl font-bold text-nomad-black">Search a catalog model</h2>
          <label htmlFor="parts-search" className="block text-[11px] font-bold uppercase tracking-[0.2em] text-nomad-black/60">Brand or model</label>
          <input id="parts-search" value={query} onChange={(e) => setQuery(e.target.value)} className={field} placeholder="La Cimbali M34, Appia Life, Mazzer 83mm…" />
          <div className="flex flex-wrap gap-2">
            {(['all', 'machine', 'grinder'] as const).map((k) => (
              <button key={k} type="button" className={chip(kind === k)} onClick={() => setKind(k)}>{k === 'all' ? 'All equipment' : k === 'machine' ? 'Espresso machines' : 'Grinders'}</button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {brands.map((b) => (
              <button key={b} type="button" className={chip(brand === b)} onClick={() => setBrand(b)}>{b === 'all' ? 'All brands' : b}</button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
            {filtered.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => { setSelectedId(m.id); setPicked([]); }}
                className={'text-left rounded-2xl border p-4 ' + (selected?.id === m.id ? 'border-nomad-gold bg-nomad-paper' : 'border-nomad-black/10 bg-white')}
              >
                <p className="text-[10px] font-bold uppercase tracking-widest text-nomad-gold mb-1">{m.kind === 'grinder' ? 'Grinder' : 'Espresso machine'}{m.preOwned ? ' · Pre-Owned' : ''}</p>
                <p className="font-serif font-bold text-nomad-black">{m.title}</p>
                <p className="text-xs text-gray-500 mt-1">{m.brand}{m.burrSize ? ' · ' + m.burrSize + 'mm burrs' : ''}{m.groups ? ' · ' + m.groups + '-group' : ''}</p>
              </button>
            ))}
            {!filtered.length && <p className="text-sm text-gray-600">No catalog model matches that search. Try another brand or clear the filters.</p>}
          </div>
        </section>

        {selected && (
          <section className="bg-white rounded-[2rem] border border-gray-100 p-6 md:p-10 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-nomad-gold mb-2">Compatible maintenance items</p>
              <h2 className="font-serif text-3xl font-bold text-nomad-black">{selected.title}</h2>
              <p className="text-gray-600 mt-2">Confirm fit for this exact model before you order. Live listings are Price on Request.</p>
              <p className="mt-3 text-sm">
                <Link to={'/product/' + selected.id} className="text-nomad-gold underline">View catalog listing</Link>
                {' · '}
                <Link to={PARTS_CATEGORY_PATH} className="text-nomad-gold underline">Parts and spares</Link>
                {' · '}
                <Link to={CLEANING_CATEGORY_PATH} className="text-nomad-gold underline">Cleaning supplies</Link>
              </p>
            </div>
            <div className="space-y-4">
              {spares.map((item) => {
                const live = findLiveProducts(products, item.productIds);
                const on = picked.includes(item.id);
                return (
                  <div key={item.id} className="border border-nomad-black/10 rounded-2xl p-5">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input type="checkbox" checked={on} onChange={() => toggle(item.id)} className="mt-1" />
                      <span>
                        <span className="font-serif font-bold text-lg text-nomad-black block">{item.name}</span>
                        <span className="text-sm text-gray-600">{item.summary}</span>
                      </span>
                    </label>
                    <div className="mt-3 flex flex-wrap gap-3 text-sm">
                      {live.map((p) => (
                        <Link key={p.id} to={productPath(p)} className="text-nomad-gold underline">{p.title}</Link>
                      ))}
                      <Link to={item.categoryPath} className="text-nomad-black/70 underline">Browse category</Link>
                      {item.quoteOnly && <span className="text-xs font-bold uppercase tracking-widest text-nomad-gold">Confirm on WhatsApp</span>}
                    </div>
                  </div>
                );
              })}
            </div>
            <button type="button" onClick={quote} className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest mb-16 md:mb-0">
              <MessageCircle size={16} /> WhatsApp quote for {selected.title}
            </button>
          </section>
        )}

        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-4">Commercial spare parts for café bars in Pakistan</h2>
          <p className="text-gray-600 leading-relaxed mb-4">Coffee Machines Hub helps cafés match group gaskets, shower screens, portafilters, grinder burrs, steam wand seals, backflush cleaners and descalers to commercial espresso machines and grinders. Search models such as La Cimbali M34, M39, M100 and M27, Nuova Simonelli Appia, Appia II and Appia Life, Rancilio Classe 6, Casadio Undici, Promac Green Plus, Fiorenzato F64E, Mazzer 83mm, Ceado 83mm, Ditting 83mm, Compak 73mm and Anfim 73mm.</p>
          <p className="text-gray-600 leading-relaxed">Need a technician as well as parts? Book service on the <Link to="/coffee-machine-service-booking" className="text-nomad-gold underline">service booking page</Link> or follow the <Link to="/barista-care-guides" className="text-nomad-gold underline">barista care guides</Link>.</p>
        </section>

        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-6">Questions</h2>
          {PARTS_FAQS.map((f) => (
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

export default SparePartsFinder;
