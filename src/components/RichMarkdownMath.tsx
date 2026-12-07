import React, { useState } from 'react';
import katex from 'katex';
import { Check, Copy } from 'lucide-react';

interface RichMarkdownMathProps {
  content: string;
}

function renderInlineSegments(line: string): React.ReactNode[] {
  // Split inline code `...`, display/inline math $...$, and **bold**
  const tokenRegex = /(`[^`]+`|\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*]+\*\*)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];

    if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={keyIdx++}
          className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono-tabular text-[13px] text-sky-700 dark:text-sky-300"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('$$') && token.endsWith('$$')) {
      const html = katex.renderToString(token.slice(2, -2).trim(), {
        displayMode: true,
        throwOnError: false,
        strict: false,
      });
      nodes.push(
        <span
          key={keyIdx++}
          className="block my-2 overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    } else if (token.startsWith('$') && token.endsWith('$')) {
      const html = katex.renderToString(token.slice(1, -1).trim(), {
        displayMode: false,
        throwOnError: false,
        strict: false,
      });
      nodes.push(
        <span
          key={keyIdx++}
          className="inline-block align-baseline mx-0.5"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={keyIdx++} className="font-semibold text-slate-900 dark:text-white">
          {token.slice(2, -2)}
        </strong>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }

  return nodes;
}

const CodeBlock: React.FC<{ lang: string; code: string }> = ({ lang, code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700/80 overflow-hidden bg-slate-950 text-slate-100">
      <div className="px-3.5 py-2 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
        <span className="font-mono-tabular">{lang || 'pseudocode'}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 hover:text-white cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-sky-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="p-3.5 overflow-x-auto text-xs font-mono leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export const RichMarkdownMath: React.FC<RichMarkdownMathProps> = ({ content }) => {
  if (!content) return null;

  // Split fenced code blocks and $$...$$ multi-line blocks first
  const blocks: Array<{ type: 'text' | 'code' | 'math'; content: string; lang?: string }> = [];
  const blockRegex = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```|\$\$([\s\S]+?)\$\$/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = blockRegex.exec(content)) !== null) {
    if (match.index > lastIdx) {
      blocks.push({ type: 'text', content: content.slice(lastIdx, match.index) });
    }
    if (match[2] !== undefined) {
      blocks.push({ type: 'code', lang: match[1] || '', content: match[2].trimEnd() });
    } else if (match[3] !== undefined) {
      blocks.push({ type: 'math', content: match[3].trim() });
    }
    lastIdx = blockRegex.lastIndex;
  }

  if (lastIdx < content.length) {
    blocks.push({ type: 'text', content: content.slice(lastIdx) });
  }

  return (
    <div className="space-y-2.5 text-[15px] leading-relaxed text-slate-800 dark:text-slate-100">
      {blocks.map((block, bIdx) => {
        if (block.type === 'code') {
          return <CodeBlock key={bIdx} lang={block.lang || ''} code={block.content} />;
        }
        if (block.type === 'math') {
          const html = katex.renderToString(block.content, {
            displayMode: true,
            throwOnError: false,
            strict: false,
          });
          return (
            <div
              key={bIdx}
              className="my-2 overflow-x-auto rounded-lg bg-slate-50 dark:bg-slate-900/70 px-3 py-2"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }

        const lines = block.content.split('\n');
        return (
          <div key={bIdx} className="space-y-1.5">
            {lines.map((rawLine, lIdx) => {
              const line = rawLine.trimEnd();
              if (!line.trim()) return <div key={lIdx} className="h-1" />;

              if (line.startsWith('### ')) {
                return (
                  <h4
                    key={lIdx}
                    className="font-display text-base font-semibold text-slate-900 dark:text-white pt-2"
                  >
                    {renderInlineSegments(line.slice(4))}
                  </h4>
                );
              }
              if (line.startsWith('## ')) {
                return (
                  <h3
                    key={lIdx}
                    className="font-display text-lg font-semibold text-slate-900 dark:text-white pt-2"
                  >
                    {renderInlineSegments(line.slice(3))}
                  </h3>
                );
              }
              if (line.startsWith('# ')) {
                return (
                  <h2
                    key={lIdx}
                    className="font-display text-xl font-semibold text-slate-900 dark:text-white pt-2"
                  >
                    {renderInlineSegments(line.slice(2))}
                  </h2>
                );
              }

              if (line.startsWith('- ') || line.startsWith('* ')) {
                return (
                  <div key={lIdx} className="flex items-start gap-2.5 pl-1">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-600 dark:bg-sky-400 shrink-0" />
                    <div className="flex-1">{renderInlineSegments(line.slice(2))}</div>
                  </div>
                );
              }

              const orderedMatch = line.match(/^(\d+\.)\s+(.*)$/);
              if (orderedMatch) {
                return (
                  <div key={lIdx} className="flex items-start gap-2.5 pl-1">
                    <span className="font-mono-tabular text-xs font-semibold text-sky-700 dark:text-sky-400 mt-1 shrink-0">
                      {orderedMatch[1]}
                    </span>
                    <div className="flex-1">{renderInlineSegments(orderedMatch[2])}</div>
                  </div>
                );
              }

              return <p key={lIdx}>{renderInlineSegments(line)}</p>;
            })}
          </div>
        );
      })}
    </div>
  );
};
