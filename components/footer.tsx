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
      <p className="foot-meta reveal" style={motionStyle(1)}>
        {FOOTER.meta}
      </p>
    </footer>
  );
}
