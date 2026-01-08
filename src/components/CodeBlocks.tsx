import { memo } from 'react';
import type { CodeBlock } from '../types/CodeBlock';

interface CodeBlocksProps {
  codeBlocks: CodeBlock[];
}

export const CodeBlocks = memo(({ codeBlocks }: CodeBlocksProps) => {
  return (
    <section id="output">
      <h2 className="text-xl font-semibold mb-4 text-gray-900">Generated code</h2>
      {codeBlocks.length === 0 ? (
        <p className="text-gray-500 italic">Code will appear after generation...</p>
      ) : (
        codeBlocks.map((block, i) => (
          <div key={`${block.title}-${i}`} className="mb-6">
            <h3 className="text-lg font-medium text-gray-800 mb-2">{block.title}</h3>
            <pre className="p-4 bg-gray-800 text-green-300 rounded-md text-sm overflow-x-auto whitespace-pre-wrap">
              {block.code}
            </pre>
          </div>
        ))
      )}
    </section>
  );
});