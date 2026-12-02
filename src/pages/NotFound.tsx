import { Link, useLocation } from 'react-router-dom';

/** The requested address, shortened so a very long one cannot break the layout. */
function asked(pathname: string): string {
  const p = pathname.replace(/\/+$/, '') || '/';
  return p.length > 28 ? `${p.slice(0, 27)}…` : p;
}

export function NotFound() {
  const { pathname } = useLocation();
  return (
    <div className="nf mx-auto grid min-h-[50vh] max-w-5xl items-center gap-12 md:grid-cols-[minmax(0,1fr)_26rem]">
      <div className="nf-text text-center md:text-left">
        <h1 className="glow text-3xl tracking-[0.35em]">SYSTEM FAILURE</h1>
        <p className="mt-4 text-sm text-phosphor/60">no such construct at this address.</p>
        <Link
          to="/"
          className="mt-6 inline-block text-sm text-phosphor/80 hover:text-phosphor-bright"
        >
          &gt; return to console
        </Link>
      </div>

      <div
        className="nf-art border border-phosphor/50 bg-terminal-raised/80 text-left"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between border-b border-phosphor/30 bg-phosphor/10 px-3 py-1.5 text-xs text-phosphor-dim">
          <span>operator@nebuchadnezzar: ~</span>
          <span className="flex gap-1.5">
            <i className="size-1.5 rounded-full bg-phosphor-dim" />
            <i className="size-1.5 rounded-full bg-phosphor-dim" />
            <i className="size-1.5 rounded-full bg-phosphor-bright" />
          </span>
        </div>
        <div className="space-y-1 p-5 text-sm leading-relaxed">
          <p className="break-all text-phosphor">$ locate --page {asked(pathname)}</p>
          <p className="text-phosphor-dim">locate: no such construct</p>
          <p className="pt-3 text-phosphor">$ echo $?</p>
          <p className="glow text-5xl text-phosphor-bright">404</p>
          <p className="pt-3 text-phosphor">$ return --console</p>
          <p>
            <span className="inline-block h-4 w-2 bg-phosphor motion-safe:animate-pulse" />
          </p>
        </div>
      </div>
    </div>
  );
}
