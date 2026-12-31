import type { Metadata } from 'next';
import { Arrow } from '@/components/arrow';
import { TOOLS_PAGE } from '@/lib/content';
import { motionStyle } from '@/lib/utils';

export const metadata: Metadata = {
  title: TOOLS_PAGE.metaTitle,
  description: TOOLS_PAGE.metaDescription,
};

export default function ToolsPage() {
  const hasAffiliate = TOOLS_PAGE.items.some((item) => item.affiliateUrl);

  return (
    <main className="wrap tools-page" id="main" lang={TOOLS_PAGE.lang}>
      <p className="eyebrow">{TOOLS_PAGE.eyebrow}</p>
      <h1>{TOOLS_PAGE.title}</h1>
      <p className="tools-lede">{TOOLS_PAGE.lede}</p>
      {hasAffiliate ? <p className="disclosure">{TOOLS_PAGE.disclosure}</p> : null}
      <ul className="stack-list">
        {TOOLS_PAGE.items.map((item, index) => (
          <li key={item.name} className="stack-item reveal" style={motionStyle(index)}>
            <div>
              <h2>{item.name}</h2>
              <p className="chip">{item.kind}</p>
            </div>
            <dl>
              <dt className="eyebrow">{TOOLS_PAGE.usedForLabel}</dt>
              <dd>{item.usedFor}</dd>
              <dt className="eyebrow">{TOOLS_PAGE.drawbackLabel}</dt>
              <dd>{item.drawback}</dd>
            </dl>
            <div className="stack-action">
              <a
                className={item.affiliateUrl ? 'btn btn--accent' : 'btn btn--outline'}
                href={item.affiliateUrl || item.href}
                target="_blank"
                rel={item.affiliateUrl ? 'sponsored noopener' : 'noopener noreferrer'}
              >
                {item.action}
                <Arrow width={1.4} />
              </a>
              {item.affiliateUrl ? (
                <span className="affiliate-label">{TOOLS_PAGE.affiliateLabel}</span>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
      <p className="trademark" lang="en">
        {TOOLS_PAGE.trademark}
      </p>
    </main>
  );
}
