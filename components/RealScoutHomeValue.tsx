'use client';

import { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

const REALSCOUT_SCRIPT =
  'https://em.realscout.com/widgets/realscout-web-components.umd.js';

/** Loads RealScout once, then mounts the home-value web component. */
export default function RealScoutHomeValue() {
  const [ready, setReady] = useState(false);
  const widgetHtml = `<realscout-home-value agent-encoded-id="${siteConfig.realscout.agentEncodedId}" include-name include-phone></realscout-home-value>`;

  useEffect(() => {
    const check = () => {
      if (typeof window !== 'undefined' && customElements.get('realscout-home-value')) {
        setReady(true);
        return true;
      }
      return false;
    };
    if (check()) return;

    let script = document.querySelector(
      `script[src="${REALSCOUT_SCRIPT}"]`
    ) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.src = REALSCOUT_SCRIPT;
      script.type = 'module';
      script.async = true;
      document.body.appendChild(script);
    }
    const onLoad = () => check();
    script.addEventListener('load', onLoad);
    const t1 = setTimeout(check, 2000);
    const t2 = setTimeout(check, 5000);
    return () => {
      script?.removeEventListener('load', onLoad);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="w-full">
      {!ready && (
        <div className="flex items-center justify-center py-10">
          <RefreshCw className="mr-2 h-6 w-6 animate-spin text-[#1C1917]" aria-hidden />
          <span className="text-[#141210]">Loading home value tool…</span>
        </div>
      )}
      <div dangerouslySetInnerHTML={{ __html: widgetHtml }} />
    </div>
  );
}
