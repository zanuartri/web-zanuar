import Image from 'next/image';
import { ABOUT, FEATURED, HERO, OTHER, TOOLS } from '@/lib/content';

function Arrow({ size = 12, width = 1.6 }: { size?: number; width?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
    >
      <path d="M3 9 9 3M4 3h5v5" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="wrap hero" id="top">
      <div>
        <h1>{HERO.title}</h1>
        <p className="hero-lede">{HERO.lede}</p>
        <div className="cta-row">
          <a className="btn btn--accent" href="#work">
            {HERO.firstCta}
          </a>
          <a className="btn btn--outline" href="#tools">
            {HERO.secondCta}
          </a>
        </div>
      </div>
      <figure className="portrait">
        <Image
          src="/avatar.png"
          alt={HERO.avatarAlt}
          width={420}
          height={420}
          unoptimized
          priority
        />
        <figcaption className="portrait-chip">{HERO.bubble}</figcaption>
      </figure>
    </section>
  );
}

export function Featured() {
  const { diagram } = FEATURED;

  return (
    <section className="wrap" id="work" aria-labelledby="work-title">
      <div className="featured">
        <div>
          <p className="eyebrow">{FEATURED.eyebrow}</p>
          <h2 id="work-title">{FEATURED.title}</h2>
          <p className="featured-lede">{FEATURED.lede}</p>
          <ul className="chips">
            {FEATURED.chips.map((chip, index) => (
              <li
                key={chip}
                className={index === 0 ? 'chip chip--dot' : 'chip'}
              >
                {chip}
              </li>
            ))}
          </ul>
          <a
            className="btn btn--ink"
            href={FEATURED.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {FEATURED.cta}
            <Arrow width={1.4} />
          </a>
        </div>
        <div className="diagram" role="img" aria-label={diagram.label}>
          <span className="node node--orchestrator">{diagram.orchestrator}</span>
          <span className="stem" aria-hidden="true" />
          <span className="node node--manager">{diagram.manager}</span>
          <svg
            className="fork"
            viewBox="0 0 100 26"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M50 0V10M16 26V10M84 26V10M16 10h68"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="leaves">
            <span className="node node--leaf">{diagram.worker}</span>
            <span className="node node--leaf">{diagram.reviewer}</span>
          </div>
          <p className="diagram-note">{diagram.note}</p>
        </div>
      </div>
    </section>
  );
}

export function SmallTools() {
  return (
    <section className="wrap section" id="tools" aria-labelledby="tools-title">
      <div className="section-head">
        <p className="eyebrow">{TOOLS.eyebrow}</p>
        <h2 id="tools-title">{TOOLS.title}</h2>
        <p className="section-lede">{TOOLS.lede}</p>
      </div>
      <div className="card-grid">
        {TOOLS.cards.map((card) => (
          <a
            key={card.name}
            className="card"
            href={card.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={card.ariaLabel}
          >
            <h3>{card.name}</h3>
            <p>{card.body}</p>
            <div className="card-foot">
              <ul className="chips">
                {card.chips.map((chip, index) => (
                  <li
                    key={chip}
                    className={index === 0 ? 'chip chip--dot' : 'chip'}
                  >
                    {chip}
                  </li>
                ))}
              </ul>
              <span className="go">
                {card.action}
                <Arrow />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export function OtherWork() {
  return (
    <section className="wrap section" id="more" aria-labelledby="more-title">
      <div className="section-head">
        <p className="eyebrow">{OTHER.eyebrow}</p>
        <h2 id="more-title">{OTHER.title}</h2>
      </div>
      <div className="list">
        {OTHER.rows.map((row) => (
          <a
            key={row.name}
            className="row"
            href={row.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={row.ariaLabel}
          >
            <span className="row-name">{row.name}</span>
            <span className="row-kind">{row.kind}</span>
            <span className="go">
              <Arrow size={14} />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="band" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <h2 id="about-title">{ABOUT.title}</h2>
        <p>{ABOUT.body}</p>
      </div>
    </section>
  );
}
