import Image from 'next/image';
import { TOOLS_PAGE } from '@/lib/content';
import { motionStyle } from '@/lib/utils';

const BARS = [
  10, 18, 30, 46, 26, 54, 38, 22, 34, 60, 44, 28, 50, 64, 40, 24, 48, 58, 32, 20, 42, 52, 30, 16, 26,
  36, 20, 10,
];

export function VoiceDiagram() {
  const { diagram } = TOOLS_PAGE;

  return (
    <div className="diagram voice" role="img" aria-label={diagram.label}>
      <span className="node node--orchestrator d-node" style={motionStyle(0)}>
        {diagram.record}
      </span>
      <svg
        className="voice-wave d-node"
        style={motionStyle(1)}
        viewBox="0 0 280 64"
        aria-hidden="true"
        fill="currentColor"
      >
        {BARS.map((height, index) => (
          <rect
            key={index}
            x={index * 10 + 3}
            y={(64 - height) / 2}
            width="4"
            height={height}
            rx="2"
          />
        ))}
      </svg>
      <span className="voice-logo d-node" style={motionStyle(2)}>
        {/* Official files, unaltered, with clear space equal to the logo height. */}
        <Image
          className="on-light"
          src="/logos/elevenlabs-logo-black.svg"
          alt=""
          width={150}
          height={19}
          unoptimized
        />
        <Image
          className="on-dark"
          src="/logos/elevenlabs-logo-white.svg"
          alt=""
          width={150}
          height={19}
          unoptimized
        />
      </span>
      <span className="voice-stem d-node" style={motionStyle(2)} aria-hidden="true" />
      <span className="voice-fork d-node" style={motionStyle(3)} aria-hidden="true" />
      <div className="leaves">
        {diagram.outputs.map((output) => (
          <span key={output} className="node node--leaf d-node" style={motionStyle(3)}>
            {output}
          </span>
        ))}
      </div>
      <p className="diagram-note d-node" style={motionStyle(4)}>
        {diagram.note}
      </p>
    </div>
  );
}
