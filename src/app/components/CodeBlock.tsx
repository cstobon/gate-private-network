import { useState } from "react";
import { Copy, Check, Terminal, Code2 } from "lucide-react";

type CodeBlockProps = {
  code: string;
  language?: string;
  isCommand?: boolean;
  title?: string;
};

export function CodeBlock({ code, language = "bash", isCommand = false, title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-lg overflow-hidden border border-border my-4 shadow-sm">
      <div className={`flex items-center justify-between px-4 py-2 ${isCommand ? "bg-zinc-800" : "bg-zinc-900"}`}>
        <div className="flex items-center gap-2">
          {isCommand ? (
            <Terminal size={14} className="text-green-400" />
          ) : (
            <Code2 size={14} className="text-blue-400" />
          )}
          <span className="text-xs text-zinc-400 font-mono">
            {title ?? (isCommand ? "Terminal" : language)}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white transition-colors px-2 py-1 rounded hover:bg-zinc-700"
        >
          {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className={`p-4 overflow-x-auto text-sm font-mono leading-relaxed ${isCommand ? "bg-zinc-950 text-green-400" : "bg-zinc-900 text-zinc-100"}`}>
        {isCommand && <span className="text-zinc-500 select-none">$ </span>}
        <code>{code}</code>
      </pre>
    </div>
  );
}
