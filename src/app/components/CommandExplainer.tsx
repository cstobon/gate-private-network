import { useState } from "react";
import { Terminal, Copy, Check, FileOutput, Lightbulb } from "lucide-react";

type CommandExplainerProps = {
  command: string;
  output: string;
  explanation: string;
  title?: string;
};

export function CommandExplainer({ command, output, explanation, title }: CommandExplainerProps) {
  const [copiedCmd, setCopiedCmd] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  return (
    <div className="rounded-lg overflow-hidden border border-border shadow-sm my-4">
      {/* Command */}
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-800">
        <div className="flex items-center gap-2">
          <Terminal size={14} className="text-green-400" />
          <span className="text-xs text-zinc-400 font-mono">{title ?? "Command"}</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white transition-colors px-2 py-1 rounded hover:bg-zinc-700"
        >
          {copiedCmd ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
          {copiedCmd ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="px-4 py-3 bg-zinc-950 text-green-400 text-sm font-mono overflow-x-auto">
        <span className="text-zinc-500 select-none">$ </span>
        <code>{command}</code>
      </pre>

      {/* Output */}
      <div className="flex items-center gap-2 px-4 py-2 bg-zinc-700 border-t border-zinc-600">
        <FileOutput size={14} className="text-yellow-400" />
        <span className="text-xs text-zinc-300 font-mono">Output</span>
      </div>
      <pre className="px-4 py-3 bg-zinc-900 text-zinc-200 text-sm font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed">
        <code>{output}</code>
      </pre>

      {/* Explanation */}
      <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 border-t border-primary/20">
        <Lightbulb size={14} className="text-primary" />
        <span className="text-xs text-primary font-semibold uppercase tracking-wide">Explicación</span>
      </div>
      <div className="px-4 py-3 bg-primary/5 border-t-0">
        <p className="text-sm text-foreground leading-relaxed">{explanation}</p>
      </div>
    </div>
  );
}