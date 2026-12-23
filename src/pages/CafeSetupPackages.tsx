import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useSeo, breadcrumbLd, faqLd } from '../utils/seo';
import { PHASE1_PAGES, PACKAGE_FAQS, CAFE_PACKAGES, APPROVED_TERMS, findProduct, productBadge } from '../data/phase1Pages';
import { isPreOwnedProduct, productPath } from '../data/productContent';

const PAGE = PHASE1_PAGES.packages;

const CafeSetupPackages: React.FC = () => {
  const { products } = useStore();
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Café setup packages', path: PAGE.path }];
  useSeo({ title: PAGE.title, description: PAGE.description, path: PAGE.path, jsonLd: [breadcrumbLd(crumbs), faqLd(PACKAGE_FAQS)] });

  return (
    <div className="animate-fade-in bg-nomad-paper min-h-screen">
      <div className="bg-nomad-black text-white pt-32 pb-16 md:pt-40">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <p className="font-sans text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4">Turnkey café setup</p>
          <h1 className="font-serif font-bold text-4xl md:text-6xl leading-[0.95] mb-6">{PAGE.h1}</h1>
          <p className="text-white/80 text-base md:text-xl max-w-3xl leading-relaxed">{PAGE.intro}</p>
        </div>
      </div>
      <div className="container mx-auto px-6 md:px-12 max-w-5xl py-16 space-y-12">
        <section className="grid gap-8">
          {CAFE_PACKAGES.map((pkg) => {
            const machine = findProduct(products, pkg.machineId);
            const grinder = findProduct(products, pkg.grinderId);
            const wa = 'https://wa.me/923104811011?text=' + encodeURIComponent(`Hello Coffee Machines Hub, I would like a quote for the ${pkg.name}.\nMachine: ${machine ? machine.title : pkg.machineId}\nGrinder: ${grinder ? grinder.title : pkg.grinderId}\n\nRef: cafe-setup-packages | ${pkg.id}`);
            return (
              <article key={pkg.id} className="bg-white rounded-[2rem] border border-gray-100 p-6 md:p-8">
                <h2 className="font-serif text-3xl font-bold text-nomad-black mb-3">{pkg.name}</h2>
                <p className="text-gray-600 mb-2">{pkg.summary}</p>
                <p className="text-sm text-gray-500 mb-6">{pkg.fit} Price on Request.</p>
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  {[machine, grinder].map((p) => p && (
                    <div key={p.id} className="border border-nomad-black/10 rounded-2xl p-4">
                      <img src={p.image} alt={p.title} className="w-full h-40 object-contain bg-nomad-paper rounded-xl mb-3" />
                      <h3 className="font-serif font-bold text-lg">{p.title}{isPreOwnedProduct(p) ? ' · Pre-Owned' : ''}</h3>
                      <p className="text-xs font-bold uppercase tracking-widest text-nomad-gold mt-2">{productBadge(p)}</p>
                      <Link to={productPath(p)} className="text-sm text-nomad-gold underline">View listing</Link>
                    </div>
                  ))}
                </div>
                <ul className="text-sm text-gray-600 space-y-1 mb-6">
                  {APPROVED_TERMS.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest"><MessageCircle size={16} /> WhatsApp quote</a>
              </article>
            );
          })}
        </section>
        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-6">Questions</h2>
          {PACKAGE_FAQS.map((f) => (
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

export default CafeSetupPackages;
