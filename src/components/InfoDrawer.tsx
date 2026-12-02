import {useEffect} from 'react';
import {infoSections} from '../content';
import {infoStore, useInfoKey} from '../lib/info';
import {scrollToHash} from '../lib/scroll';

/** Editorial slide-in drawer for header & footer informational links. */
export function InfoDrawer() {
  const key = useInfoKey();
  const entry = key ? infoSections[key] : undefined;
  const open = Boolean(entry);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && infoStore.close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const jumpTo = (hash: string) => {
    infoStore.close();
    window.setTimeout(() => scrollToHash(hash), 120);
  };

  return (
    <>
      <div
        aria-hidden
        onClick={() => infoStore.close()}
        className={`fixed inset-0 z-50 bg-ink/60 backdrop-blur-[2px] transition-opacity duration-700 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        aria-label={entry?.title ?? 'Studio information'}
        aria-hidden={!open}
        data-lenis-prevent
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-[460px] flex-col bg-ink-2 text-bone transition-transform duration-[900ms] ease-drawer ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-bone/10 px-7 py-6">
          <p className="label text-paraiba">{entry?.eyebrow ?? 'Studio'}</p>
          <button type="button" onClick={() => infoStore.close()} className="label text-bone/60 hover:text-bone">
            Close ✕
          </button>
        </div>

        {entry && (
          <div className="flex flex-1 flex-col overflow-y-auto px-7 py-8">
            <h2 className="display text-[clamp(34px,4vw,48px)] leading-[0.95] text-bone">{entry.title}</h2>
            <p className="mt-5 text-[14px] leading-[1.65] text-bone/70">{entry.body}</p>

            <dl className="mt-8 divide-y divide-bone/10 border-y border-bone/10">
              {entry.details.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="label text-bone/45">{label}</dt>
                  <dd className="text-right text-[13.5px] text-bone/85">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto flex flex-col gap-3 pt-8">
              <button
                type="button"
                onClick={() => jumpTo('#set')}
                className="glint label h-12 w-full rounded-full bg-paraiba text-ink"
              >
                <span className="relative z-10">View the collection</span>
              </button>
              <button
                type="button"
                onClick={() => jumpTo('#viewing')}
                className="label h-12 w-full rounded-full border border-bone/20 text-bone/80 transition-colors hover:border-bone/50 hover:text-bone"
              >
                Book a private viewing
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
