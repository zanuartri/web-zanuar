import { FOOTER, LINKS } from '@/lib/content';

export function Footer() {
  return (
    <footer className="wrap foot">
      <div>
        <h2>{FOOTER.title}</h2>
        <a className="btn btn--ink" href={LINKS.email}>
          {FOOTER.action}
        </a>
      </div>
      <p className="foot-meta">{FOOTER.meta}</p>
    </footer>
  );
}
