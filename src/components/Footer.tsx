import {useRef, useState, type CSSProperties, type FormEvent} from 'react';
import {brand, footer} from '../content';
import {useFitText} from '../hooks/useFitText';
import {useReveals} from '../hooks/useReveals';
import {infoStore} from '../lib/info';
import {scrollToHash} from '../lib/scroll';

const LINK_HASH: Record<string, string> = {
  'The Deep End': '#film',
  Earrings: '#undertow-drops',
  Necklaces: '#deep-end-pendant',
  Rings: '#night-swim-ring',
};

export function Footer() {
  const ref = useReveals<HTMLElement>();
  const word = useFitText<HTMLSpanElement>();
  const emailRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState('');
  const [requestedFor, setRequestedFor] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) return;
    setRequestedFor(cleaned);
    setEmail('');
  };

  const onFooterLink = (label: string) => {
    if (label === 'Book a viewing') {
      scrollToHash('#viewing');
      window.setTimeout(() => emailRef.current?.focus(), 400);
      return;
    }
    const hash = LINK_HASH[label];
    if (hash) {
      scrollToHash(hash);
      return;
    }
    infoStore.open(label);
  };

  return (
    <footer ref={ref} className="relative overflow-hidden bg-ink px-5 pt-[clamp(64px,10vh,120px)] pb-8 text-bone md:px-10">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-10 md:grid-cols-12">
          <div id="viewing" data-reveal className="md:col-span-5">
            <p className="display text-[clamp(34px,3.6vw,56px)]">
              Book a private <em className="text-paraiba">viewing</em>
            </p>
            {requestedFor ? (
              <div className="mt-6 max-w-[440px] border-b border-paraiba/40 pb-3">
                <p className="text-[14px] text-bone/85">
                  Request received for <span className="text-paraiba">{requestedFor}</span>. Our studio will follow up with available viewing times.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setRequestedFor(null);
                    window.setTimeout(() => emailRef.current?.focus(), 50);
                  }}
                  className="label mt-3 cursor-pointer text-bone/55 hover:text-paraiba"
                >
                  Send another request →
                </button>
              </div>
            ) : (
              <form className="mt-6 flex max-w-[440px] items-center border-b border-bone/25 pb-2" onSubmit={onSubmit}>
                <input
                  ref={emailRef}
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  aria-label="Email"
                  className="flex-1 bg-transparent py-2 text-[14px] text-bone placeholder:text-bone/35 focus:outline-none"
                />
                <button type="submit" className="label cursor-pointer text-bone/70 hover:text-paraiba">
                  Request →
                </button>
              </form>
            )}
          </div>
          {footer.columns.map(([title, links], i) => (
            <div key={title} data-reveal style={{'--d': `${(i + 1) * 90}ms`} as CSSProperties} className="md:col-span-2 md:col-start-auto">
              <p className="label text-bone/40">{title}</p>
              <ul className="mt-4 space-y-2.5">
                {links.map((l) => (
                  <li key={l}>
                    <button
                      type="button"
                      onClick={() => onFooterLink(l)}
                      className="cursor-pointer text-left text-[13.5px] text-bone/75 transition-colors hover:text-paraiba"
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-[clamp(56px,10vh,120px)]" aria-hidden>
          <span ref={word} className="display inline-block leading-[0.8] whitespace-nowrap text-bone">
            AV<em className="text-paraiba">É</em>RINE
          </span>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-bone/10 pt-6 text-[11.5px] text-bone/35 md:flex-row md:items-baseline md:justify-between">
          <p>
            © 2026 {brand.name} · {brand.collection} · Developed by Dhanush Palanisamy
          </p>
          <p className="max-w-[60ch]">{footer.concept}</p>
        </div>
      </div>
    </footer>
  );
}
