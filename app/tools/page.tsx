import type { Metadata } from 'next';
import Image from 'next/image';
import { Arrow } from '@/components/arrow';
import { ToolIcon } from '@/components/tools/tool-icon';
import { VoiceDiagram } from '@/components/tools/voice-diagram';
import { STACK_FEATURED, STACK_GROUPS, TOOLS_PAGE, type StackTool } from '@/lib/content';
import { cn, motionStyle } from '@/lib/utils';

export const metadata: Metadata = {
  title: TOOLS_PAGE.metaTitle,
  description: TOOLS_PAGE.metaDescription,
};

const linkProps = (tool: StackTool) => ({
  href: tool.affiliateUrl || tool.href,
  target: '_blank',
  rel: tool.affiliateUrl ? 'sponsored noopener' : 'noopener noreferrer',
});

function FeaturedTool({ tool }: { tool: StackTool }) {
  return (
    <section className="wrap" aria-labelledby="featured-tool">
      <div className="featured tools-featured">
        <div>
          <p className="eyebrow reveal" style={motionStyle(0)}>
            {TOOLS_PAGE.featuredEyebrow}
          </p>
          <h2 id="featured-tool" className="reveal" style={motionStyle(1)}>
            {tool.name}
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
      <div className="tool-head">
        {tool.icon ? <ToolIcon name={tool.icon} /> : null}
        <h3 id={id}>{tool.name}</h3>
      </div>
      <div id={`${id}-about`}>
        <p>{tool.body}</p>
        <p className="tool-drawback">{tool.drawback}</p>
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
  return (
    <main id="main" lang={TOOLS_PAGE.lang}>
      <section className="wrap tools-hero">
        <div>
          <h1 className="hero-enter" style={motionStyle(0)}>
            {TOOLS_PAGE.title}
          </h1>
          <p className="hero-lede hero-enter" style={motionStyle(1)}>
            {TOOLS_PAGE.lede}
          </p>
        </div>
        <figure className="portrait hero-enter" style={motionStyle(2)}>
          <Image
            src="/avatar.png"
            alt={TOOLS_PAGE.avatarAlt}
            width={260}
            height={260}
            unoptimized
            priority
          />
          <figcaption className="portrait-chip hero-enter" style={motionStyle(3)}>
            {TOOLS_PAGE.bubble}
          </figcaption>
        </figure>
      </section>
      <FeaturedTool tool={STACK_FEATURED} />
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
      <div className="wrap">
        <p className="trademark" lang="en">
          {TOOLS_PAGE.trademark}
        </p>
      </div>
    </main>
  );
}
