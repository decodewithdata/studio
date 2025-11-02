'use client';

import React from 'react';

interface MarkdownDisplayProps {
  content: string;
}

export function MarkdownDisplay({ content }: MarkdownDisplayProps) {
  const parseMarkdown = (text: string) => {
    const lines = text.split('\n');
    const elements: JSX.Element[] = [];
    let listType: 'ul' | 'ol' | null = null;
    let listItems: string[] = [];
    let inCodeBlock = false;
    let codeBlockContent: string[] = [];

    const flushList = () => {
      if (listItems.length > 0) {
        if (listType === 'ul') {
          elements.push(
            <ul key={elements.length} className="list-disc space-y-2 pl-6 my-4">
              {listItems.map((item, index) => (
                <li key={index} dangerouslySetInnerHTML={{ __html: parseInline(item) }}></li>
              ))}
            </ul>
          );
        }
        listItems = [];
        listType = null;
      }
    };

    const flushCodeBlock = () => {
      if (inCodeBlock) {
        elements.push(
          <pre key={elements.length} className="bg-muted p-4 rounded-md my-4 overflow-x-auto">
            <code>{codeBlockContent.join('\n')}</code>
          </pre>
        );
        codeBlockContent = [];
        inCodeBlock = false;
      }
    };

    const parseInline = (line: string) => {
      return line
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/__(.*?)__/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/_(.*?)_/g, '<em>$1</em>')
        .replace(/`(.*?)`/g, '<code class="bg-muted text-foreground px-1 py-0.5 rounded-sm">$1</code>');
    };

    lines.forEach((line, index) => {
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          flushCodeBlock();
        } else {
          flushList();
          inCodeBlock = true;
        }
        return;
      }

      if (inCodeBlock) {
        codeBlockContent.push(line);
        return;
      }

      if (line.trim() === '') {
        flushList();
        elements.push(<div key={`br-${index}`} className="h-4" />);
        return;
      }

      if (line.startsWith('# ')) {
        flushList();
        elements.push(<h1 key={index} className="text-3xl font-bold mt-6 mb-4 pb-2 border-b" dangerouslySetInnerHTML={{ __html: parseInline(line.substring(2)) }}></h1>);
      } else if (line.startsWith('## ')) {
        flushList();
        elements.push(<h2 key={index} className="text-2xl font-bold mt-6 mb-4" dangerouslySetInnerHTML={{ __html: parseInline(line.substring(3)) }}></h2>);
      } else if (line.startsWith('### ')) {
        flushList();
        elements.push(<h3 key={index} className="text-xl font-bold mt-4 mb-2" dangerouslySetInnerHTML={{ __html: parseInline(line.substring(4)) }}></h3>);
      } else if (line.startsWith('#### ')) {
        flushList();
        elements.push(<h4 key={index} className="text-lg font-bold mt-4 mb-2" dangerouslySetInnerHTML={{ __html: parseInline(line.substring(5)) }}></h4>);
      } else if (line.startsWith('* ') || line.startsWith('- ')) {
        if (listType !== 'ul') {
          flushList();
          listType = 'ul';
        }
        listItems.push(line.substring(2));
      } else {
        flushList();
        elements.push(<p key={index} className="my-2 leading-relaxed" dangerouslySetInnerHTML={{ __html: parseInline(line) }}></p>);
      }
    });

    flushList();
    flushCodeBlock();

    return elements;
  };

  return <div className="max-w-none">{parseMarkdown(content)}</div>;
}
