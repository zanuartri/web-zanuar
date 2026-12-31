import { FOOTER, LINKS } from '@/lib/content';
import { motionStyle } from '@/lib/utils';

export function Footer() {
  return (
    <footer className="wrap foot">
      <div className="reveal" style={motionStyle(0)}>
        <h2>{FOOTER.title}</h2>
        <a className="btn btn--ink" href={LINKS.email}>
          {FOOTER.action}
        </a>
      </div>
      <div className="foot-side reveal" style={motionStyle(1)}>
        {/* A full page load, not next/link: MotionLayer observes .reveal once per load. */}
        <a className="foot-link" href={FOOTER.tools.href}>
          {FOOTER.tools.label}
        </a>
        <p className="foot-meta">{FOOTER.meta}</p>
      </div>
    </footer>
  );
}
