'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { FEATURED } from '@/lib/content';
import { motionStyle } from '@/lib/utils';

type FlowPaths = { stem: string; left: string; right: string };

const pathStyle = (path: string) =>
  ({ '--flow-path': path ? `path("${path}")` : 'none' }) as CSSProperties;

export function DiagramFlow() {
  const { diagram } = FEATURED;
  const card = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<FlowPaths>({ stem: '', left: '', right: '' });

  useEffect(() => {
    const root = card.current;
    if (!root) return;

    const measure = () => {
      const box = root.getBoundingClientRect();
      const orchestrator = root.querySelector<HTMLElement>('.node--orchestrator');
      const manager = root.querySelector<HTMLElement>('.node--manager');
      const leaves = root.querySelectorAll<HTMLElement>('.node--leaf');
      const horizontal = root.querySelector<SVGPathElement>('.d-line--x');
      if (!orchestrator || !manager || leaves.length < 2 || !horizontal) return;

      const round = (value: number) => Math.round(value * 100) / 100;
      const centerX = (node: HTMLElement) => {
        const rect = node.getBoundingClientRect();
        return round(rect.left - box.left + rect.width / 2);
      };
      const top = (node: HTMLElement) => round(node.getBoundingClientRect().top - box.top);
      const bottom = (node: HTMLElement) => round(node.getBoundingClientRect().bottom - box.top);
      const line = horizontal.getBoundingClientRect();
      const bend = round(line.top + line.height / 2 - box.top);
      const parentX = centerX(manager);
      const workerX = centerX(leaves[0]);
      const reviewerX = centerX(leaves[1]);

      setPaths({
        stem: `M ${parentX} ${bottom(orchestrator)} V ${top(manager)}`,
        left: `M ${parentX} ${bottom(manager)} V ${bend} H ${workerX} V ${top(leaves[0])}`,
        right: `M ${parentX} ${bottom(manager)} V ${bend} H ${reviewerX} V ${top(leaves[1])}`,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    root.querySelectorAll('.node, .fork').forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={card} className="diagram" role="img" aria-label={diagram.label}>
      <svg className="flow-lines" aria-hidden="true">
        <path
          className="flow-path flow-path--stem d-line"
          style={motionStyle(0)}
          d={paths.stem}
          pathLength={1}
        />
        <path
          className="flow-path flow-path--branch d-line"
          style={motionStyle(1)}
          d={paths.left}
          pathLength={1}
        />
        <path
          className="flow-path flow-path--branch d-line"
          style={motionStyle(1)}
          d={paths.right}
          pathLength={1}
        />
      </svg>
      <span className="flow-dot flow-dot--stem" style={pathStyle(paths.stem)} aria-hidden="true" />
      <span className="flow-dot flow-dot--left" style={pathStyle(paths.left)} aria-hidden="true" />
      <span className="flow-dot flow-dot--right" style={pathStyle(paths.right)} aria-hidden="true" />
      <span className="node node--orchestrator d-node" style={motionStyle(0)} tabIndex={0}>
        {diagram.orchestrator}
      </span>
      <span className="stem" aria-hidden="true" />
      <span className="node node--manager d-node" style={motionStyle(1)} tabIndex={0}>
        {diagram.manager}
      </span>
      <svg className="fork" viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true">
        <path className="d-line--x" d="M16 10h68" fill="none" stroke="none" />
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
  );
}
