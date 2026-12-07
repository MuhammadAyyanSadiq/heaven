import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

interface Segment {
  type: 'text' | 'inline-math' | 'display-math';
  content: string;
}

function tokenizeMath(input: string): Segment[] {
  const segments: Segment[] = [];
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        content: input.slice(lastIndex, match.index),
      });
    }

    if (match[1] !== undefined) {
      segments.push({
        type: 'display-math',
        content: match[1].trim(),
      });
    } else if (match[2] !== undefined) {
      segments.push({
        type: 'inline-math',
        content: match[2].trim(),
      });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({
      type: 'text',
      content: input.slice(lastIndex),
    });
  }

  return segments;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  if (!text) return null;

  const lines = text.split('\n');

  return (
    <div className={`space-y-1.5 ${className}`}>
      {lines.map((line, lineIdx) => {
        if (!line.trim()) {
          return <div key={lineIdx} className="h-1.5" />;
        }
        const segments = tokenizeMath(line);
        return (
          <p key={lineIdx} className="leading-relaxed">
            {segments.map((seg, segIdx) => {
              if (seg.type === 'text') {
                return <React.Fragment key={segIdx}>{seg.content}</React.Fragment>;
              }
              const html = katex.renderToString(seg.content, {
                displayMode: seg.type === 'display-math',
                throwOnError: false,
                strict: false,
              });
              if (seg.type === 'display-math') {
                return (
                  <span
                    key={segIdx}
                    className="block my-2 overflow-x-auto"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                );
              }
              return (
                <span
                  key={segIdx}
                  className="inline-block align-baseline mx-0.5"
                  dangerouslySetInnerHTML={{ __html: html }}
                />
              );
            })}
          </p>
        );
      })}
    </div>
  );
};
