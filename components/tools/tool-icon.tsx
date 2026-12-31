import type { ToolIconName } from '@/lib/content';

const PATHS: Record<ToolIconName, string> = {
  agent: 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14',
  image: 'M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.5L20 17M15 9.5h.01',
  terminal: 'M4 5h16v14H4zM8 10l2.5 2L8 14M12.5 14.5H16',
  layers: 'M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4',
  api: 'M9 5C6.5 5 8 11 5 12c3 1 1.5 7 4 7M15 5c2.5 0 1 6 4 7-3 1-1.5 7-4 7',
};

export function ToolIcon({ name }: { name: ToolIconName }) {
  return (
    <span className="tool-icon" aria-hidden="true">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={PATHS[name]} />
      </svg>
    </span>
  );
}
