"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { RoadmapNode } from "../data/roadmap";
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from "./liquid-glass/glass-button-group";
import { Mark } from "./marks";

function HighlightedCode({ text }: { text: string }) {
  const tokens = text.split(/(\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:public|private|protected|internal|class|struct|record|interface|abstract|virtual|override|sealed|static|void|var|new|return|if|else|throw|async|await|using|namespace|readonly|int|string|bool|decimal|double|true|false|null|this|where|in|for|foreach|try|catch|finally|const|default|is|as|out|ref|enum|switch|case|yield|partial|init|required)\b|\b\d+(?:\.\d+)?\b)/g);
  return <>{tokens.map((token, i) => {
    const kind = token.startsWith("//") ? "comment" : /^["']/.test(token) ? "string" : /^\d/.test(token) ? "number" : i % 2 ? "keyword" : "";
    return <span key={i} className={kind ? `syntax-${kind}` : undefined}>{token}</span>;
  })}</>;
}

export function ExpandedNodeModal({ node, completed, onToggle, onClose }: {
  node: RoadmapNode; completed: boolean; onToggle: () => void; onClose: () => void;
}) {
  const dialog = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); closeRef.current(); }
      if (e.key === "Tab") {
        const focusable = Array.from(dialog.current?.querySelectorAll<HTMLElement>("button, a[href], [tabindex='0']") ?? []);
        if (!focusable.length) { e.preventDefault(); return; }
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog.current)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      previous?.focus({ preventScroll: true });
    };
  }, []);
  return <motion.div ref={dialog} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="node-heading"
    className="expanded-modal" layoutId={`node-${node.id}`}
    transition={{ type: "spring", stiffness: 220, damping: 27 }}>
    <div className="modal-scroll">
      <div className="modal-inner">
        <header className="modal-header">
          <div>
            <div className="eyebrow">{node.kind === "branch" ? `RAMIFICAÇÃO ${node.branchGroup ?? node.id}${node.branchStep !== undefined && node.branchStep > 0 ? ` · ETAPA 0${node.branchStep + 1}` : ""}` : `PARTE 0${node.part} · ${node.id}`}</div>
            <h2 id="node-heading">{node.title}</h2>
          </div>
          <GlassButtonGroup aria-label="Ações do conteúdo" surface="liquid" size="lg">
            <GlassButtonGroupItem onClick={onToggle} aria-label={completed ? "Desmarcar conclusão" : "Marcar como concluído"} aria-pressed={completed} className={completed ? "checked-action" : ""}><Mark name="check" /></GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem onClick={onClose} aria-label="Fechar conteúdo"><Mark name="close" /></GlassButtonGroupItem>
          </GlassButtonGroup>
        </header>
        <article className="lesson-prose">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
            a: ({ children, href }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>,
            pre: ({ children }) => <pre className="code-block">{children}</pre>,
            code: ({ className, children }) => className?.includes("language-")
              ? <code className={className}><HighlightedCode text={String(children).replace(/\n$/, "")} /></code>
              : <code>{children}</code>,
          }}>{node.markdown}</ReactMarkdown>
        </article>
        <button className="return-button" onClick={onClose}><Mark name="close" size={16} /> Voltar ao mapa</button>
      </div>
    </div>
  </motion.div>;
}
