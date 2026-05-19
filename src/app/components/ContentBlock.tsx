import { useState } from "react";
import { Terminal, Copy, Check, Image as ImageIcon, Video, ExternalLink } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

type ShellContent = {
  type: "shell";
  code: string;
  title?: string;
  caption?: string;
};

type ImageContent = {
  type: "image";
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
};

type VideoContent = {
  type: "video";
  src: string;
  title?: string;
  caption?: string;
  /** pass true for YouTube/Vimeo embed URLs */
  isEmbed?: boolean;
};

export type ContentBlockProps = ShellContent | ImageContent | VideoContent;

function ShellBlock({ code, title, caption }: ShellContent) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-lg overflow-hidden border border-border shadow-sm">
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-800">
        <div className="flex items-center gap-2">
          <Terminal size={14} className="text-green-400" />
          <span className="text-xs text-zinc-400 font-mono">{title ?? "Shell"}</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white transition-colors px-2 py-1 rounded hover:bg-zinc-700"
        >
          {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="px-4 py-4 bg-zinc-950 text-green-400 text-sm font-mono overflow-x-auto leading-relaxed whitespace-pre">
        {code.split("\n").map((line, i) => (
          <div key={i} className="flex gap-3">
            <span className="text-zinc-600 select-none w-5 text-right shrink-0">{i + 1}</span>
            <span>
              {line.startsWith("#") ? (
                <span className="text-zinc-500">{line}</span>
              ) : line.startsWith("$") ? (
                <>
                  <span className="text-yellow-500">$</span>
                  <span>{line.slice(1)}</span>
                </>
              ) : (
                line
              )}
            </span>
          </div>
        ))}
      </pre>
      {caption && (
        <div className="px-4 py-2 bg-zinc-900 border-t border-zinc-800">
          <p className="text-xs text-zinc-400 italic">{caption}</p>
        </div>
      )}
    </div>
  );
}

function ImageBlock({ src, alt, caption, credit }: ImageContent) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="rounded-lg overflow-hidden border border-border shadow-sm">
        <div className="flex items-center gap-2 px-4 py-2 bg-accent border-b border-border">
          <ImageIcon size={14} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground font-mono">{alt}</span>
        </div>
        <div
          className="relative cursor-zoom-in group"
          onClick={() => setOpen(true)}
        >
          <ImageWithFallback
            src={src}
            alt={alt}
            className="w-full max-h-96 object-cover block"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
            <ExternalLink size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow" />
          </div>
        </div>
        {(caption || credit) && (
          <div className="px-4 py-2 bg-accent border-t border-border flex items-center justify-between gap-4">
            {caption && <p className="text-xs text-muted-foreground italic">{caption}</p>}
            {credit && <p className="text-xs text-muted-foreground shrink-0">Photo: {credit}</p>}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setOpen(false)}
        >
          <img
            src={src}
            alt={alt}
            className="max-w-full max-h-full rounded shadow-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          {caption && (
            <p className="absolute bottom-6 text-white/70 text-sm text-center px-4">{caption}</p>
          )}
        </div>
      )}
    </>
  );
}

function VideoBlock({ src, title, caption, isEmbed }: VideoContent) {
  return (
    <div className="rounded-lg overflow-hidden border border-border shadow-sm">
      <div className="flex items-center gap-2 px-4 py-2 bg-accent border-b border-border">
        <Video size={14} className="text-muted-foreground" />
        <span className="text-xs text-muted-foreground font-mono">{title ?? "Video"}</span>
      </div>
      <div className="relative w-full bg-black" style={{ paddingTop: "56.25%" }}>
        {isEmbed ? (
          <iframe
            src={src}
            title={title ?? "Video"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        ) : (
          <video
            src={src}
            controls
            className="absolute inset-0 w-full h-full"
          />
        )}
      </div>
      {caption && (
        <div className="px-4 py-2 bg-accent border-t border-border">
          <p className="text-xs text-muted-foreground italic">{caption}</p>
        </div>
      )}
    </div>
  );
}

export function ContentBlock(props: ContentBlockProps) {
  if (props.type === "shell") return <ShellBlock {...props} />;
  if (props.type === "image") return <ImageBlock {...props} />;
  return <VideoBlock {...props} />;
}