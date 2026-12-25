import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useSeo, breadcrumbLd, faqLd } from '../utils/seo';
import { PwaInstallButton } from '../components/PwaInstall';
import {
  PHASE2_PAGES, TRACKER_FAQS, TRACKER_CHECKS, TRACKER_STORAGE_KEY, catalogModels, warrantyStatus,
  trackerServiceMessage, trackerPartsMessage,
} from '../data/phase2Pages';

const PAGE = PHASE2_PAGES.tracker;
const field = 'w-full bg-white border border-nomad-black/10 rounded-xl px-4 py-3 text-sm text-nomad-black focus:outline-none focus:border-nomad-gold';
const label = 'block text-[11px] font-bold uppercase tracking-[0.2em] text-nomad-black/60 mb-2';

interface SavedMachine {
  id: string;
  kind: 'machine' | 'grinder';
  catalogId: string;
  modelName: string;
  serial: string;
  installDate: string;
  checks: Record<string, string>;
}

const loadSaved = (): SavedMachine[] => {
  try {
    const raw = localStorage.getItem(TRACKER_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const todayIso = () => new Date().toISOString().slice(0, 10);

const MachineCareTracker: React.FC = () => {
  const { products } = useStore();
  const models = useMemo(() => catalogModels(products), [products]);
  const [machines, setMachines] = useState<SavedMachine[]>([]);
  const [ready, setReady] = useState(false);
  const [catalogId, setCatalogId] = useState('');
  const [customModel, setCustomModel] = useState('');
  const [kind, setKind] = useState<'machine' | 'grinder'>('machine');
  const [serial, setSerial] = useState('');
  const [installDate, setInstallDate] = useState('');
  const [error, setError] = useState('');

  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Machine care tracker', path: PAGE.path }];
  useSeo({ title: PAGE.title, description: PAGE.description, path: PAGE.path, jsonLd: [breadcrumbLd(crumbs), faqLd(TRACKER_FAQS)] });

  useEffect(() => {
    setMachines(loadSaved());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(TRACKER_STORAGE_KEY, JSON.stringify(machines));
  }, [machines, ready]);

  const addMachine = (e: React.FormEvent) => {
    e.preventDefault();
    const catalog = models.find((m) => m.id === catalogId);
    const modelName = catalog ? catalog.title : customModel.trim();
    if (!modelName) {
      setError('Select a catalog model or enter a custom model name.');
      return;
    }
    setError('');
    const next: SavedMachine = {
      id: 'm-' + Date.now(),
      kind: catalog ? catalog.kind : kind,
      catalogId: catalog ? catalog.id : '',
      modelName,
      serial: serial.trim(),
      installDate,
      checks: {},
    };
    setMachines((cur) => [next, ...cur]);
    setCatalogId('');
    setCustomModel('');
    setSerial('');
    setInstallDate('');
  };

  const markCheck = (machineId: string, checkId: string) => {
    setMachines((cur) => cur.map((m) => (m.id === machineId ? { ...m, checks: { ...m.checks, [checkId]: todayIso() } } : m)));
  };

  const removeMachine = (machineId: string) => setMachines((cur) => cur.filter((m) => m.id !== machineId));

  return (
    <div className="animate-fade-in bg-nomad-paper min-h-screen">
      <div className="bg-nomad-black text-white pt-24 pb-8 md:pt-40 md:pb-16">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <p className="font-sans text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-3 md:mb-4">On-device café care</p>
          <h1 className="font-serif font-bold text-3xl md:text-6xl leading-[0.95] mb-4 md:mb-6">{PAGE.h1}</h1>
          <p className="text-white/80 text-sm md:text-xl max-w-3xl leading-relaxed">{PAGE.intro}</p>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-5xl py-10 md:py-16 space-y-12">
        <section className="bg-white rounded-[2rem] border border-gray-100 p-5 md:p-10">
          <h2 className="font-serif text-3xl font-bold text-nomad-black mb-3">Install the CMH web app</h2>
          <p className="text-gray-600 mb-5 pr-12">Add Coffee Machines Hub to your home screen so the tracker, spare parts finder and care guides open like an app during service.</p>
          <PwaInstallButton />
        </section>

        <form onSubmit={addMachine} className="bg-white rounded-[2rem] border border-gray-100 p-6 md:p-10 space-y-5">
          <h2 className="font-serif text-3xl font-bold text-nomad-black">Add a machine or grinder</h2>
          <div>
            <label htmlFor="tracker-model" className={label}>Catalog model</label>
            <select id="tracker-model" value={catalogId} onChange={(e) => setCatalogId(e.target.value)} className={field}>
              <option value="">Select from the live catalog</option>
              {models.map((m) => (
                <option key={m.id} value={m.id}>{m.title}{m.kind === 'grinder' ? ' · Grinder' : ''}{m.preOwned ? ' · Pre-Owned' : ''}</option>
              ))}
            </select>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="tracker-custom" className={label}>Or custom model</label>
              <input id="tracker-custom" value={customModel} onChange={(e) => setCustomModel(e.target.value)} className={field} placeholder="Brand and model" />
            </div>
            <div>
              <label htmlFor="tracker-kind" className={label}>Custom type</label>
              <select id="tracker-kind" value={kind} onChange={(e) => setKind(e.target.value as 'machine' | 'grinder')} className={field}>
                <option value="machine">Commercial espresso machine</option>
                <option value="grinder">Commercial grinder</option>
              </select>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="tracker-serial" className={label}>Serial number (optional)</label>
              <input id="tracker-serial" value={serial} onChange={(e) => setSerial(e.target.value)} className={field} />
            </div>
            <div>
              <label htmlFor="tracker-date" className={label}>Installation date</label>
              <input id="tracker-date" type="date" value={installDate} onChange={(e) => setInstallDate(e.target.value)} className={field} />
            </div>
          </div>
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button type="submit" className="bg-nomad-black text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-nomad-gold">Save on this device</button>
        </form>

        <section className="space-y-6">
          <h2 className="font-serif text-3xl font-bold text-nomad-black">Saved equipment</h2>
          {!machines.length && <p className="text-gray-600">No machines saved yet. Add a catalog model or a custom model to start the warranty and care checklist.</p>}
          {machines.map((machine) => {
            const warranty = warrantyStatus(machine.installDate);
            return (
              <article key={machine.id} className="bg-white rounded-[2rem] border border-gray-100 p-6 md:p-8 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-nomad-gold mb-1">{machine.kind === 'grinder' ? 'Commercial grinder' : 'Commercial espresso machine'}</p>
                    <h3 className="font-serif font-bold text-2xl text-nomad-black">{machine.modelName}</h3>
                    <p className="text-sm text-gray-600 mt-1">Serial: {machine.serial || 'Not recorded'} · Installed: {machine.installDate || 'Not recorded'}</p>
                  </div>
                  <button type="button" onClick={() => removeMachine(machine.id)} className="p-2 text-gray-400 hover:text-nomad-black" aria-label={'Remove ' + machine.modelName}><Trash2 size={18} /></button>
                </div>
                <p className={'text-sm font-semibold ' + (warranty.state === 'active' ? 'text-green-700' : warranty.state === 'expired' ? 'text-red-700' : 'text-gray-600')}>{warranty.label}</p>
                {(['daily', 'weekly', 'monthly'] as const).map((cadence) => (
                  <div key={cadence}>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-nomad-black/50 mb-2">{cadence} checks</p>
                    <div className="space-y-2">
                      {TRACKER_CHECKS.filter((c) => c.cadence === cadence).map((check) => (
                        <label key={check.id} className="flex items-center gap-3 text-sm text-gray-700">
                          <input type="checkbox" checked={machine.checks[check.id] === todayIso()} onChange={() => markCheck(machine.id, check.id)} />
                          <span>{check.label}{machine.checks[check.id] ? ' · last done ' + machine.checks[check.id] : ''}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="flex flex-wrap gap-3">
                  <a href={'https://wa.me/923104811011?text=' + encodeURIComponent(trackerServiceMessage(machine))} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-full text-xs font-bold uppercase tracking-widest"><MessageCircle size={16} /> Book a technician</a>
                  <a href={'https://wa.me/923104811011?text=' + encodeURIComponent(trackerPartsMessage(machine))} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-nomad-black/10 px-5 py-3 rounded-full text-xs font-bold uppercase tracking-widest">Order parts</a>
                  <Link to="/spare-parts-finder" className="inline-flex items-center px-5 py-3 rounded-full text-xs font-bold uppercase tracking-widest text-nomad-gold">Open spare parts finder</Link>
                </div>
              </article>
            );
          })}
        </section>

        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-6">Questions</h2>
          {TRACKER_FAQS.map((f) => (
            <div key={f.question} className="border-b border-nomad-black/10 pb-5 mb-5">
              <h3 className="text-lg font-serif font-bold text-nomad-black mb-2">{f.question}</h3>
              <p className="text-gray-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
          <p className="text-gray-600">Read the <Link to="/warranty" className="text-nomad-gold underline">approved warranty terms</Link> and <Link to="/barista-care-guides" className="text-nomad-gold underline">barista care guides</Link>.</p>
        </section>
      </div>
    </div>
  );
};

export default MachineCareTracker;
