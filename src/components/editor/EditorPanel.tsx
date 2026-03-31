'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pencil, X, Save, Palette, Type, Layout, Star, MessageSquare, Sparkles, ChevronDown, Download, Image as ImageIcon, Upload, Loader2 } from 'lucide-react';
import { useEditor } from './EditorProvider';
import type { ThemePreset } from '@/types/config';

export function EditorPanel() {
  const editor = useEditor();
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('content');

  if (!editor) return null;

  const { config, updateConfig, saveConfig, isDirty, setIsEditing } = editor;

  const tabs = [
    { id: 'content', label: 'Content', icon: Type },
    { id: 'theme', label: 'Theme', icon: Palette },
    { id: 'images', label: 'Images', icon: ImageIcon },
    { id: 'features', label: 'Features', icon: Layout },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'social', label: 'Social', icon: MessageSquare },
    { id: 'setup', label: 'Setup', icon: Download },
    { id: 'effects', label: 'Effects', icon: Sparkles },
  ];

  return (
    <>
      <button
        onClick={() => { setOpen(!open); setIsEditing(!open); }}
        className="fixed bottom-6 right-6 z-[100] flex h-14 w-14 items-center justify-center rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95"
        style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6)' }}
        title="Toggle Editor"
      >
        {open ? <X size={22} color="white" /> : <Pencil size={22} color="white" />}
      </button>

      {isDirty && (
        <button
          onClick={saveConfig}
          className="fixed bottom-6 right-24 z-[100] flex h-14 items-center gap-2 rounded-full bg-green-600 px-5 text-white shadow-2xl transition-all hover:scale-105 active:scale-95"
        >
          <Save size={18} />
          <span className="text-sm font-medium">Save</span>
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 z-[90] h-full w-[340px] overflow-y-auto border-l border-[var(--color-border)] bg-[var(--color-background)] shadow-2xl"
          >
            <div className="p-5">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold text-[var(--color-text)]">Editor</h2>
                <span className="rounded-full bg-purple-500/20 px-2.5 py-0.5 text-xs font-medium text-purple-400">DEV ONLY</span>
              </div>

              <div className="mb-5 flex flex-wrap gap-1.5">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-[var(--color-primary)] text-white'
                        : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
                    }`}
                  >
                    <tab.icon size={11} />
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === 'content' && <ContentTab config={config} updateConfig={updateConfig} />}
              {activeTab === 'theme' && <ThemeTab config={config} updateConfig={updateConfig} />}
              {activeTab === 'images' && <ImagesTab config={config} updateConfig={updateConfig} />}
              {activeTab === 'features' && <FeaturesTab config={config} updateConfig={updateConfig} />}
              {activeTab === 'reviews' && <ReviewsTab config={config} updateConfig={updateConfig} />}
              {activeTab === 'social' && <SocialTab config={config} updateConfig={updateConfig} />}
              {activeTab === 'setup' && <SetupTab config={config} updateConfig={updateConfig} />}
              {activeTab === 'effects' && <EffectsTab config={config} updateConfig={updateConfig} />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// --- Shared UI ---

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <label className="mb-1.5 block text-xs font-semibold text-[var(--color-text-secondary)]">{children}</label>;
}

function FieldHint({ children }: { children: React.ReactNode }) {
  return <span className="mb-1 block text-[10px] text-[var(--color-text-secondary)] opacity-60">{children}</span>;
}

function TextInput({ label, hint, value, onChange }: { label: string; hint?: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="mb-3">
      <SectionLabel>{label}</SectionLabel>
      {hint && <FieldHint>{hint}</FieldHint>}
      <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]" />
    </div>
  );
}

function TextArea({ label, hint, value, onChange, rows = 3 }: { label: string; hint?: string; value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <div className="mb-3">
      <SectionLabel>{label}</SectionLabel>
      {hint && <FieldHint>{hint}</FieldHint>}
      <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={rows} className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)] resize-none" />
    </div>
  );
}

function ColorInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="mb-2 flex items-center justify-between">
      <span className="text-xs text-[var(--color-text-secondary)]">{label}</span>
      <div className="flex items-center gap-2">
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className="w-20 rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-1 text-xs text-[var(--color-text)] outline-none" />
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="h-7 w-7 cursor-pointer rounded border border-[var(--color-border)]" />
      </div>
    </div>
  );
}

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <span className="text-xs text-[var(--color-text-secondary)]">{label}</span>
      <button onClick={() => onChange(!value)} className={`h-6 w-11 rounded-full transition-all ${value ? 'bg-[var(--color-primary)]' : 'bg-gray-600'}`}>
        <div className={`h-5 w-5 rounded-full bg-white transition-transform ${value ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
      </button>
    </div>
  );
}

function CollapsibleSection({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="mb-4 rounded-lg border border-[var(--color-border)]">
      <button onClick={() => setIsOpen(!isOpen)} className="flex w-full items-center justify-between px-3 py-2.5">
        <span className="text-xs font-semibold text-[var(--color-text)]">{title}</span>
        <ChevronDown size={14} className={`text-[var(--color-text-secondary)] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && <div className="border-t border-[var(--color-border)] p-3">{children}</div>}
    </div>
  );
}

// --- Image Picker ---

function ImagePicker({ label, hint, value, onChange, folder }: { label: string; hint?: string; value: string; onChange: (v: string) => void; folder?: string }) {
  const [images, setImages] = useState<string[]>([]);
  const [showPicker, setShowPicker] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (showPicker) {
      fetch('/api/assets').then(r => r.json()).then(d => setImages(d.images ?? [])).catch(() => {});
    }
  }, [showPicker]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    if (folder) formData.append('dest', folder);
    const res = await fetch('/api/upload', { method: 'POST', body: formData });
    if (res.ok) {
      const data = await res.json();
      onChange(data.path);
      setShowPicker(false);
    }
  };

  const filtered = folder ? images.filter(i => i.includes(folder)) : images;

  return (
    <div className="mb-3">
      <SectionLabel>{label}</SectionLabel>
      {hint && <FieldHint>{hint}</FieldHint>}
      <div className="flex items-center gap-2">
        <div className="flex-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-xs text-[var(--color-text)] truncate">
          {value || 'No image selected'}
        </div>
        <button onClick={() => setShowPicker(!showPicker)} className="rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] p-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text)]">
          <ImageIcon size={14} />
        </button>
      </div>

      {showPicker && (
        <div className="mt-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-2">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-semibold text-[var(--color-text-secondary)]">Select from assets</span>
            <button onClick={() => fileRef.current?.click()} className="flex items-center gap-1 text-[10px] text-[var(--color-primary)] hover:underline">
              <Upload size={10} /> Upload new
            </button>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleUpload} className="hidden" />
          </div>
          <div className="grid grid-cols-4 gap-1 max-h-32 overflow-y-auto">
            {filtered.map(img => (
              <button key={img} onClick={() => { onChange(img); setShowPicker(false); }}
                className={`overflow-hidden rounded border ${value === img ? 'border-[var(--color-primary)]' : 'border-transparent'} aspect-square`}>
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
            {filtered.length === 0 && <p className="col-span-4 py-2 text-center text-[10px] text-[var(--color-text-secondary)]">No images. Upload one!</p>}
          </div>
        </div>
      )}
    </div>
  );
}

// --- Tabs ---

function ContentTab({ config, updateConfig }: { config: any; updateConfig: (p: string, v: unknown) => void }) {
  return (
    <div>
      <div className="mb-4 rounded-lg border border-purple-500/30 bg-purple-500/5 p-3">
        <p className="text-[10px] text-purple-300 leading-relaxed">Fields here update the page live. Hit Save to write changes to config.ts.</p>
      </div>

      <CollapsibleSection title="Landing Page Hero" defaultOpen>
        <TextArea label="Headline" hint="The big text visitors see first" value={config.hero.headline} onChange={(v) => updateConfig('hero.headline', v)} rows={2} />
        <TextArea label="Subheadline" hint="Supporting text below the headline" value={config.hero.subheadline} onChange={(v) => updateConfig('hero.subheadline', v)} rows={2} />
      </CollapsibleSection>

      <CollapsibleSection title="App Info" defaultOpen>
        <TextInput label="App Name" hint="Shown in header, footer, CTA" value={config.app.name} onChange={(v) => updateConfig('app.name', v)} />
        <TextInput label="Tagline" hint="Short tagline for footer & SEO" value={config.app.tagline} onChange={(v) => updateConfig('app.tagline', v)} />
        <TextArea label="Description" hint="Full description for SEO metadata" value={config.app.description} onChange={(v) => updateConfig('app.description', v)} />
      </CollapsibleSection>

      <CollapsibleSection title="Store Links">
        <TextInput label="App Store URL" value={config.app.appStoreUrl ?? ''} onChange={(v) => updateConfig('app.appStoreUrl', v)} />
        <TextInput label="Play Store URL" value={config.app.playStoreUrl ?? ''} onChange={(v) => updateConfig('app.playStoreUrl', v)} />
        <TextInput label="Website URL" hint="Used for SEO canonical" value={config.app.websiteUrl} onChange={(v) => updateConfig('app.websiteUrl', v)} />
      </CollapsibleSection>

      <CollapsibleSection title="Footer">
        <TextInput label="Developer Name" value={config.footer.developer} onChange={(v) => updateConfig('footer.developer', v)} />
        <TextInput label="Email" value={config.footer.email ?? ''} onChange={(v) => updateConfig('footer.email', v)} />
        <TextInput label="Copyright" value={config.footer.copyright} onChange={(v) => updateConfig('footer.copyright', v)} />
      </CollapsibleSection>

      <CollapsibleSection title="SEO">
        <TextInput label="Page Title" value={config.seo.title} onChange={(v) => updateConfig('seo.title', v)} />
        <TextArea label="Meta Description" value={config.seo.description} onChange={(v) => updateConfig('seo.description', v)} rows={2} />
      </CollapsibleSection>
    </div>
  );
}

function ImagesTab({ config, updateConfig }: { config: any; updateConfig: (p: string, v: unknown) => void }) {
  const screenshots = (config.screenshots?.images ?? []) as string[];

  const addScreenshot = (path: string) => {
    updateConfig('screenshots.images', [...screenshots, path]);
  };

  const removeScreenshot = (index: number) => {
    updateConfig('screenshots.images', screenshots.filter((_: string, i: number) => i !== index));
  };

  const updateScreenshot = (index: number, path: string) => {
    const updated = [...screenshots];
    updated[index] = path;
    updateConfig('screenshots.images', updated);
  };

  return (
    <div>
      <ImagePicker label="App Icon" hint="Shown in header, hero, footer" value={config.app.icon} onChange={(v) => updateConfig('app.icon', v)} folder="assets" />

      <ImagePicker label="Hero Screenshot" hint="Main screenshot in the hero section" value={config.hero.heroScreenshot ?? ''} onChange={(v) => updateConfig('hero.heroScreenshot', v)} folder="assets/screenshots" />

      <div className="mt-4">
        <SectionLabel>Screenshots Carousel</SectionLabel>
        <FieldHint>Shown in the scrollable device carousel</FieldHint>
        <div className="flex flex-col gap-2 mt-2">
          {screenshots.map((src: string, i: number) => (
            <div key={i} className="flex items-center gap-2">
              <div className="h-10 w-6 overflow-hidden rounded border border-[var(--color-border)]">
                <img src={src} alt="" className="h-full w-full object-cover" />
              </div>
              <ImagePicker label="" value={src} onChange={(v) => updateScreenshot(i, v)} folder="assets/screenshots" />
              <button onClick={() => removeScreenshot(i)} className="text-xs text-red-400 hover:text-red-300 shrink-0">x</button>
            </div>
          ))}
        </div>
        <button
          onClick={() => addScreenshot('/assets/screenshots/screenshot-1.png')}
          className="mt-2 w-full rounded-lg border border-dashed border-[var(--color-border)] py-2 text-xs text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
        >
          + Add Screenshot
        </button>
      </div>

      <div className="mt-4">
        <SectionLabel>Device Frame</SectionLabel>
        <div className="flex gap-1.5 flex-wrap">
          {(['iphone-15-pro', 'iphone-14', 'ipad', 'android'] as const).map((d) => (
            <button key={d} onClick={() => updateConfig('screenshots.deviceType', d)}
              className={`rounded-lg border px-2.5 py-1.5 text-[11px] transition-all ${config.screenshots.deviceType === d ? 'border-[var(--color-primary)] text-[var(--color-primary)]' : 'border-[var(--color-border)] text-[var(--color-text-secondary)]'}`}>
              {d}
            </button>
          ))}
        </div>
      </div>

      <ImagePicker label="OG Image" hint="Social sharing preview image" value={config.seo.ogImage ?? ''} onChange={(v) => updateConfig('seo.ogImage', v)} folder="assets" />
    </div>
  );
}

function SetupTab({ config, updateConfig }: { config: any; updateConfig: (p: string, v: unknown) => void }) {
  const [appStoreUrl, setAppStoreUrl] = useState(config.app.appStoreUrl ?? '');
  const [playStoreUrl, setPlayStoreUrl] = useState(config.app.playStoreUrl ?? '');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const runSetup = async () => {
    if (!appStoreUrl && !playStoreUrl) return;
    setLoading(true);
    setStatus('Fetching app data...');

    try {
      const res = await fetch('/api/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ appStoreUrl, playStoreUrl }),
      });
      const data = await res.json();

      if (data.error) {
        setStatus(`Error: ${data.error}`);
        setLoading(false);
        return;
      }

      const appData = data.appStore ?? data.playStore;
      if (appData) {
        setStatus('Applying data...');
        updateConfig('app.name', appData.name);
        updateConfig('app.tagline', appData.tagline);
        updateConfig('app.description', appData.description);
        if (appStoreUrl) updateConfig('app.appStoreUrl', appStoreUrl);
        if (playStoreUrl) updateConfig('app.playStoreUrl', playStoreUrl);

        updateConfig('hero.headline', appData.name + '\nReimagined.');
        updateConfig('hero.subheadline', appData.tagline);

        if (appData.icon) updateConfig('app.icon', appData.icon);
        if (appData.screenshots?.length) {
          updateConfig('screenshots.images', appData.screenshots);
          updateConfig('hero.heroScreenshot', appData.screenshots[0]);
        }
        if (appData.reviews?.length) updateConfig('reviews', appData.reviews);

        if (data.appStore) {
          updateConfig('socialProof.appStoreRating', data.appStore.rating);
          updateConfig('socialProof.appStoreReviewCount', data.appStore.reviewCount);
        }
        if (data.playStore) {
          updateConfig('socialProof.playStoreRating', data.playStore.rating);
          updateConfig('socialProof.playStoreReviewCount', data.playStore.reviewCount);
        }

        updateConfig('seo.title', appData.name + ' - ' + appData.tagline);
        updateConfig('seo.description', appData.description?.slice(0, 160));

        setStatus('Done! Data applied. Hit Save to persist.');
      }
    } catch (err) {
      setStatus(`Error: ${(err as Error).message}`);
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="mb-4 rounded-lg border border-blue-500/30 bg-blue-500/5 p-3">
        <p className="text-[10px] text-blue-300 leading-relaxed">Paste your App Store or Play Store URL to auto-fill everything: name, description, icon, screenshots, reviews, and ratings.</p>
      </div>

      <TextInput label="Apple App Store URL" hint="e.g., https://apps.apple.com/app/id123456789" value={appStoreUrl} onChange={setAppStoreUrl} />
      <TextInput label="Google Play URL (optional)" hint="e.g., https://play.google.com/store/apps/details?id=com.app" value={playStoreUrl} onChange={setPlayStoreUrl} />

      <button
        onClick={runSetup}
        disabled={loading || (!appStoreUrl && !playStoreUrl)}
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-primary)] py-2.5 text-sm font-medium text-white transition-all hover:opacity-90 disabled:opacity-50"
      >
        {loading ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
        {loading ? 'Fetching...' : 'Fetch & Auto-fill'}
      </button>

      {status && (
        <p className={`mt-3 text-xs ${status.startsWith('Error') ? 'text-red-400' : 'text-green-400'}`}>{status}</p>
      )}
    </div>
  );
}

function ThemeTab({ config, updateConfig }: { config: any; updateConfig: (p: string, v: unknown) => void }) {
  const presets: { id: ThemePreset; label: string; desc: string }[] = [
    { id: 'apple-dark', label: 'Apple Dark', desc: 'Deep blacks, blue accent' },
    { id: 'apple-light', label: 'Apple Light', desc: 'Clean whites, soft grays' },
    { id: 'minimal', label: 'Minimal', desc: 'Ultra-clean, near-white' },
    { id: 'vibrant', label: 'Vibrant', desc: 'Dark with neon gradients' },
  ];

  const presetColors: Record<string, Record<string, string>> = {
    'apple-dark': { primary: '#0A84FF', secondary: '#5E5CE6', accent: '#FF9F0A', background: '#000000', surface: '#1C1C1E', text: '#F5F5F7', textSecondary: '#86868B', border: '#38383A' },
    'apple-light': { primary: '#0066CC', secondary: '#5856D6', accent: '#FF9500', background: '#FFFFFF', surface: '#F5F5F7', text: '#1D1D1F', textSecondary: '#6E6E73', border: '#D2D2D7' },
    minimal: { primary: '#1A1A1A', secondary: '#4A4A4A', accent: '#0066FF', background: '#FAFAFA', surface: '#FFFFFF', text: '#1A1A1A', textSecondary: '#717171', border: '#E5E5E5' },
    vibrant: { primary: '#6366F1', secondary: '#EC4899', accent: '#F59E0B', background: '#0F0F23', surface: '#1A1A3E', text: '#FFFFFF', textSecondary: '#A1A1B5', border: '#2D2D5F' },
  };

  const currentColors = { ...(presetColors[config.theme.preset] ?? presetColors['apple-dark']), ...config.theme.colors };

  return (
    <div>
      <SectionLabel>Theme Preset</SectionLabel>
      <div className="mb-4 grid grid-cols-2 gap-2">
        {presets.map((p) => (
          <button key={p.id} onClick={() => { updateConfig('theme.preset', p.id); updateConfig('theme.colors', {}); }}
            className={`rounded-lg border p-2 text-left transition-all ${config.theme.preset === p.id ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/10' : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'}`}>
            <div className="text-xs font-medium text-[var(--color-text)]">{p.label}</div>
            <div className="text-[10px] text-[var(--color-text-secondary)]">{p.desc}</div>
          </button>
        ))}
      </div>

      <CollapsibleSection title="Custom Colors">
        {Object.entries(currentColors).map(([key, value]) => (
          <ColorInput key={key} label={key} value={value as string} onChange={(v) => updateConfig(`theme.colors.${key}`, v)} />
        ))}
      </CollapsibleSection>

      <SectionLabel>Border Radius</SectionLabel>
      <div className="mb-4 flex gap-1.5">
        {(['none', 'sm', 'md', 'lg', 'full'] as const).map((r) => (
          <button key={r} onClick={() => updateConfig('theme.borderRadius', r)}
            className={`flex-1 rounded-lg border px-2 py-1.5 text-xs transition-all ${(config.theme.borderRadius ?? 'lg') === r ? 'border-[var(--color-primary)] text-[var(--color-primary)]' : 'border-[var(--color-border)] text-[var(--color-text-secondary)]'}`}>
            {r}
          </button>
        ))}
      </div>
    </div>
  );
}

function FeaturesTab({ config, updateConfig }: { config: any; updateConfig: (p: string, v: unknown) => void }) {
  const features = config.features as Array<{ icon: string; title: string; description: string }>;
  const updateFeature = (i: number, f: string, v: string) => {
    const u = [...features]; u[i] = { ...u[i], [f]: v }; updateConfig('features', u);
  };

  return (
    <div>
      {features.map((f, i) => (
        <div key={i} className="mb-3 rounded-lg border border-[var(--color-border)] p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--color-text-secondary)]">Feature {i + 1}</span>
            <button onClick={() => updateConfig('features', features.filter((_, j) => j !== i))} className="text-xs text-red-400 hover:text-red-300">Remove</button>
          </div>
          <TextInput label="Icon" value={f.icon} onChange={(v) => updateFeature(i, 'icon', v)} />
          <TextInput label="Title" value={f.title} onChange={(v) => updateFeature(i, 'title', v)} />
          <TextInput label="Description" value={f.description} onChange={(v) => updateFeature(i, 'description', v)} />
        </div>
      ))}
      <button onClick={() => updateConfig('features', [...features, { icon: 'sparkles', title: 'New Feature', description: 'Description' }])}
        className="w-full rounded-lg border border-dashed border-[var(--color-border)] py-2 text-xs text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]">
        + Add Feature
      </button>
    </div>
  );
}

function ReviewsTab({ config, updateConfig }: { config: any; updateConfig: (p: string, v: unknown) => void }) {
  const reviews = config.reviews as Array<{ author: string; rating: number; text: string; date?: string }>;
  const updateReview = (i: number, f: string, v: string | number) => {
    const u = [...reviews]; u[i] = { ...u[i], [f]: v }; updateConfig('reviews', u);
  };

  return (
    <div>
      {reviews.map((r, i) => (
        <div key={i} className="mb-3 rounded-lg border border-[var(--color-border)] p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--color-text-secondary)]">Review {i + 1}</span>
            <button onClick={() => updateConfig('reviews', reviews.filter((_, j) => j !== i))} className="text-xs text-red-400 hover:text-red-300">Remove</button>
          </div>
          <TextInput label="Author" value={r.author} onChange={(v) => updateReview(i, 'author', v)} />
          <div className="mb-3"><SectionLabel>Rating</SectionLabel>
            <div className="flex gap-1">{[1,2,3,4,5].map(s => (
              <button key={s} onClick={() => updateReview(i, 'rating', s)} className={`text-lg ${s <= r.rating ? 'text-yellow-400' : 'text-gray-600'}`}>★</button>
            ))}</div>
          </div>
          <TextArea label="Text" value={r.text} onChange={(v) => updateReview(i, 'text', v)} rows={2} />
        </div>
      ))}
      <button onClick={() => updateConfig('reviews', [...reviews, { author: 'User', rating: 5, text: 'Great app!', date: new Date().toISOString().split('T')[0] }])}
        className="w-full rounded-lg border border-dashed border-[var(--color-border)] py-2 text-xs text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]">
        + Add Review
      </button>
    </div>
  );
}

function SocialTab({ config, updateConfig }: { config: any; updateConfig: (p: string, v: unknown) => void }) {
  return (
    <div>
      <TextInput label="App Store Rating" value={String(config.socialProof.appStoreRating ?? '')} onChange={(v) => updateConfig('socialProof.appStoreRating', parseFloat(v) || 0)} />
      <TextInput label="App Store Reviews" value={String(config.socialProof.appStoreReviewCount ?? '')} onChange={(v) => updateConfig('socialProof.appStoreReviewCount', parseInt(v) || 0)} />
      <TextInput label="Play Store Rating" value={String(config.socialProof.playStoreRating ?? '')} onChange={(v) => updateConfig('socialProof.playStoreRating', parseFloat(v) || 0)} />
      <TextInput label="Play Store Reviews" value={String(config.socialProof.playStoreReviewCount ?? '')} onChange={(v) => updateConfig('socialProof.playStoreReviewCount', parseInt(v) || 0)} />
    </div>
  );
}

function EffectsTab({ config, updateConfig }: { config: any; updateConfig: (p: string, v: unknown) => void }) {
  const bg = config.background ?? {};
  return (
    <div>
      <SectionLabel>Particle Background</SectionLabel>
      <Toggle label="Enabled" value={!!bg.particles} onChange={(v) => updateConfig('background.particles', v)} />
      <Toggle label="Connect Lines" value={bg.connectLines !== false} onChange={(v) => updateConfig('background.connectLines', v)} />
      <Toggle label="Mouse Interaction" value={bg.mouseInteraction !== false} onChange={(v) => updateConfig('background.mouseInteraction', v)} />
      <TextInput label="Particle Count" value={String(bg.particleCount ?? 40)} onChange={(v) => updateConfig('background.particleCount', parseInt(v) || 40)} />
    </div>
  );
}
