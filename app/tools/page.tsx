import type { Metadata } from 'next';
import Image from 'next/image';
import { Fragment } from 'react';
import { Arrow } from '@/components/arrow';
import { Logo } from '@/components/tools/logo';
import { VoiceDiagram } from '@/components/tools/voice-diagram';
import { STACK_FEATURED, STACK_GROUPS, TOOLS_PAGE, type StackTool } from '@/lib/content';
import { hasLogoFiles } from '@/lib/logo-files';
import { cn, motionStyle } from '@/lib/utils';

export const metadata: Metadata = {
  title: TOOLS_PAGE.metaTitle,
  description: TOOLS_PAGE.metaDescription,
};

const linkProps = (tool: { href: string; affiliateUrl?: string }) => ({
  href: tool.affiliateUrl || tool.href,
  target: '_blank',
  rel: tool.affiliateUrl ? 'sponsored noopener' : 'noopener noreferrer',
});

function FeaturedTool() {
  const tool = STACK_FEATURED;

  return (
    <section className="wrap" aria-labelledby="featured-tool">
      <div className="featured tools-featured">
        <div>
          <p className="reveal" style={motionStyle(0)}>
            <Logo logo={tool.logo} alt="" />
          </p>
          <h2 id="featured-tool" className="reveal" style={motionStyle(1)}>
            {tool.title}
          </h2>
          <p className="featured-lede reveal" style={motionStyle(2)}>
            {tool.body}
          </p>
          <p className="tool-drawback reveal" style={motionStyle(2)}>
            {tool.drawback}
          </p>
          <div className="tool-action reveal" style={motionStyle(3)}>
            <a className="btn btn--accent" {...linkProps(tool)}>
              {TOOLS_PAGE.openLabel} {tool.name}
              <Arrow width={1.4} />
            </a>
            {tool.affiliateUrl ? (
              <span className="chip chip--dot">{TOOLS_PAGE.affiliateLabel}</span>
            ) : null}
          </div>
          {tool.affiliateUrl ? (
            <div className="thanks reveal" style={motionStyle(4)}>
              <p>{TOOLS_PAGE.thanks}</p>
              <p className="thanks-note">{TOOLS_PAGE.disclosure}</p>
            </div>
          ) : null}
        </div>
        <VoiceDiagram />
      </div>
    </section>
  );
}

function ToolCard({ tool, id, index }: { tool: StackTool; id: string; index: number }) {
  return (
    <a
      className="card reveal"
      style={motionStyle(index + 1)}
      aria-labelledby={id}
      aria-describedby={`${id}-about`}
      {...linkProps(tool)}
    >
      <h3 id={id} className="tool-name">
        {hasLogoFiles(tool.logo) ? <Logo logo={tool.logo} alt={tool.name} /> : tool.name}
      </h3>
      <div id={`${id}-about`}>
        <p>{tool.body}</p>
        {tool.drawback ? <p className="tool-drawback">{tool.drawback}</p> : null}
      </div>
      <div className="card-foot">
        <ul className="chips">
          <li className="chip">{tool.plan}</li>
          {tool.affiliateUrl ? (
            <li className="chip chip--dot">{TOOLS_PAGE.affiliateLabel}</li>
          ) : null}
        </ul>
        <span className="go">
          {TOOLS_PAGE.openLabel}
          <Arrow />
        </span>
      </div>
    </a>
  );
}

export default function ToolsPage() {
  const titleWords = TOOLS_PAGE.title.split(' ');

  return (
    <main id="main" lang={TOOLS_PAGE.lang}>
      <section className="wrap tools-hero">
        <div>
          <h1>
            {titleWords.map((word, index) => (
              <Fragment key={word}>
                {index > 0 ? ' ' : null}
                <span className="hero-enter hero-word" style={motionStyle(index)}>
                  {word}
                </span>
              </Fragment>
            ))}
          </h1>
          <p className="hero-lede hero-enter" style={motionStyle(titleWords.length + 1)}>
            {TOOLS_PAGE.lede}
          </p>
        </div>
        <figure className="portrait hero-enter" style={motionStyle(titleWords.length)}>
          <Image
            src="/avatar.png"
            alt={TOOLS_PAGE.avatarAlt}
            width={260}
            height={260}
            unoptimized
            priority
          />
          <figcaption
            className="portrait-chip hero-enter"
            style={motionStyle(titleWords.length + 2)}
          >
            {TOOLS_PAGE.bubble}
          </figcaption>
        </figure>
      </section>
      <FeaturedTool />
      {STACK_GROUPS.map((group, groupIndex) => (
        <section
          key={group.title}
          className="wrap section"
          aria-labelledby={`tools-group-${groupIndex}`}
        >
          <div className="section-head reveal" style={motionStyle(0)}>
            <h2 id={`tools-group-${groupIndex}`}>{group.title}</h2>
          </div>
          <div className={cn('card-grid', group.items.length === 3 && 'card-grid--three')}>
            {group.items.map((tool, index) => (
              <ToolCard
                key={tool.name}
                tool={tool}
                id={`tool-${groupIndex}-${index}`}
                index={index}
              />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
