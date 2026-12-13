import Image from 'next/image';
import { Fragment } from 'react';
import { ABOUT, FEATURED, HERO, OTHER, TOOLS } from '@/lib/content';
import { motionStyle } from '@/lib/utils';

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
        <h1>
          {HERO.title.split(' ').map((word, index) => (
            <Fragment key={word}>
              {index > 0 ? ' ' : null}
              <span className="hero-enter hero-word" style={motionStyle(index)}>
                {word}
              </span>
            </Fragment>
          ))}
        </h1>
        <p className="hero-lede hero-enter" style={motionStyle(7)}>
          {HERO.lede}
        </p>
        <div className="cta-row">
          <a className="btn btn--accent hero-enter" style={motionStyle(8)} href="#work">
            {HERO.firstCta}
          </a>
          <a className="btn btn--outline hero-enter" style={motionStyle(9)} href="#tools">
            {HERO.secondCta}
          </a>
        </div>
      </div>
      <figure className="portrait hero-enter" style={motionStyle(6)}>
        <Image
          src="/avatar.png"
          alt={HERO.avatarAlt}
          width={420}
          height={420}
          unoptimized
          priority
        />
        <figcaption className="portrait-chip hero-enter" style={motionStyle(8)}>
          {HERO.bubble}
        </figcaption>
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
          <p className="eyebrow reveal" style={motionStyle(0)}>
            {FEATURED.eyebrow}
          </p>
          <h2 id="work-title" className="reveal" style={motionStyle(1)}>
            {FEATURED.title}
          </h2>
          <p className="featured-lede reveal" style={motionStyle(2)}>
            {FEATURED.lede}
          </p>
          <ul className="chips reveal" style={motionStyle(3)}>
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
            className="btn btn--ink reveal"
            style={motionStyle(4)}
            href={FEATURED.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {FEATURED.cta}
            <Arrow width={1.4} />
          </a>
        </div>
        <div className="diagram" role="img" aria-label={diagram.label}>
          <span className="flow-dot flow-dot--stem" aria-hidden="true" />
          <span className="flow-dot flow-dot--left" aria-hidden="true" />
          <span className="flow-dot flow-dot--right" aria-hidden="true" />
          <span
            className="node node--orchestrator d-node"
            style={motionStyle(0)}
            tabIndex={0}
          >
            {diagram.orchestrator}
          </span>
          <span className="stem d-line" style={motionStyle(0)} aria-hidden="true" />
          <span className="node node--manager d-node" style={motionStyle(1)} tabIndex={0}>
            {diagram.manager}
          </span>
          <svg
            className="fork"
            viewBox="0 0 100 26"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="d-line d-line--x"
              style={motionStyle(1)}
              d="M16 10h68"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              className="d-line"
              style={motionStyle(1)}
              d="M16 10V26"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              className="d-line"
              style={motionStyle(1)}
              d="M84 10V26"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="leaves">
            <span className="node node--leaf d-node" style={motionStyle(2)} tabIndex={0}>
              {diagram.worker}
            </span>
            <span className="node node--leaf d-node" style={motionStyle(2)} tabIndex={0}>
              {diagram.reviewer}
            </span>
          </div>
          <p className="diagram-note d-node" style={motionStyle(3)}>
            {diagram.note}
          </p>
        </div>
      </div>
    </section>
  );
}

export function SmallTools() {
  return (
    <section className="wrap section" id="tools" aria-labelledby="tools-title">
      <div className="section-head reveal" style={motionStyle(0)}>
        <p className="eyebrow">{TOOLS.eyebrow}</p>
        <h2 id="tools-title">{TOOLS.title}</h2>
        <p className="section-lede">{TOOLS.lede}</p>
      </div>
      <div className="card-grid">
        {TOOLS.cards.map((card, index) => (
          <a
            key={card.name}
            className="card reveal"
            style={motionStyle(index + 1)}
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
      <div className="section-head reveal" style={motionStyle(0)}>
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
        <h2 id="about-title" className="reveal" style={motionStyle(0)}>
          {ABOUT.title}
        </h2>
        <p className="reveal" style={motionStyle(1)}>
          {ABOUT.body}
        </p>
      </div>
    </section>
  );
}
