import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, ShieldCheck, Star, Store } from 'lucide-react';

type Stat = {
  target: number;
  decimals: number;
  suffix: string;
  title: string;
  description: string;
  Icon: typeof Award;
};

// Verified Coffee Machines Hub facts only.
const STATS: Stat[] = [
  {
    target: 5,
    decimals: 0,
    suffix: '+',
    title: 'Years of Experience',
    description: 'Supplying Italian commercial espresso machines, grinders, and barista equipment across Pakistan.',
    Icon: Award,
  },
  {
    target: 300,
    decimals: 0,
    suffix: '+',
    title: 'Cafés & Restaurants Equipped',
    description: 'Trusted by specialty cafés, restaurants, and hospitality setups nationwide.',
    Icon: Store,
  },
  {
    target: 4.7,
    decimals: 1,
    suffix: '★',
    title: 'Google Rated',
    description: 'Rated 4.7 out of 5 across 30+ verified Google reviews from Pakistani café owners.',
    Icon: Star,
  },
  {
    target: 6,
    decimals: 0,
    suffix: ' Months',
    title: 'Service Warranty',
    description: 'Backed by in-house technicians plus free delivery and installation in Lahore & Islamabad.',
    Icon: ShieldCheck,
  },
];

const DURATION_MS = 1600;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const formatValue = (stat: Stat, value: number) => {
  const n = stat.decimals > 0 ? value.toFixed(stat.decimals) : String(Math.round(value));
  return n + stat.suffix;
};

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const WhyChooseUs: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [values, setValues] = useState(() => STATS.map((s) => s.target));

  useLayoutEffect(() => {
    const reduced = prefersReducedMotion();
    setReduceMotion(reduced);
    if (reduced) {
      setInView(true);
      setValues(STATS.map((s) => s.target));
    } else {
      setValues(STATS.map(() => 0));
    }
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || reduceMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.28, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduceMotion]);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION_MS);
      const eased = easeOutCubic(t);
      setValues(STATS.map((s) => s.target * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
      else setValues(STATS.map((s) => s.target));
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="why-choose-us"
      className="bg-nomad-paper rounded-t-[3rem] md:rounded-t-[5rem] pt-20 pb-16 md:pt-28 md:pb-24 shadow-[0_-20px_40px_rgba(0,0,0,0.08)] relative z-30 -mt-16"
      aria-labelledby="why-choose-us-heading"
    >
      <span id="why-coffee-machines-hub" className="sr-only" />
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="inline-flex items-center rounded-full border border-nomad-gold/30 bg-white/80 px-4 py-1.5 text-[10px] md:text-xs font-bold uppercase tracking-[0.22em] text-nomad-gold shadow-sm">
            Why Choose Us
          </span>
          <h2 id="why-choose-us-heading" className="mt-5 text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-nomad-black leading-tight">
            Commercial Coffee Equipment. Backed by Real Support.
          </h2>
          <p className="mt-4 text-sm md:text-base text-gray-600 leading-relaxed">
            Italian commercial espresso machines, grinders, and barista equipment, supplied with installation and after-sales care across Pakistan.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {STATS.map((stat, idx) => {
            const Icon = stat.Icon;
            return (
              <article
                key={stat.title}
                className={`why-stat-card bg-white rounded-2xl md:rounded-3xl p-6 md:p-7 border border-nomad-black/5 shadow-[0_10px_30px_rgba(59,38,27,0.06)] ${
                  inView || reduceMotion ? 'is-visible' : ''
                }`}
                style={{ transitionDelay: reduceMotion ? '0ms' : `${idx * 90}ms` }}
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-nomad-gold/25 bg-nomad-paper text-nomad-gold" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.6} />
                </span>
                <p className="mt-5 font-serif text-4xl md:text-[2.6rem] font-bold text-nomad-black leading-none tabular-nums">
                  {formatValue(stat, values[idx])}
                </p>
                <h3 className="mt-3 text-sm md:text-base font-bold text-nomad-gold">{stat.title}</h3>
                <p className="mt-2 text-xs md:text-sm text-gray-600 leading-relaxed">{stat.description}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 md:mt-12 text-center">
          <Link to="/about" className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-nomad-black border-b border-nomad-gold pb-1 hover:text-nomad-gold transition-colors">
            More about us <ArrowRight size={14} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
