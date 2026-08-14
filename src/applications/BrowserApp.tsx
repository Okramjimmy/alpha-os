import { useEffect, useRef, useState } from "react";
import TUIWindow, { TUIDivider } from "../components/tui/TUIWindow";
import TUIHeader from "../components/tui/TUIHeader";
import TUICursor from "../components/tui/TUICursor";
import { BROWSER_HISTORY, BROWSER_PAGES, DEFAULT_BROWSER_PAGE } from "../data/mockData";

const HOME = BROWSER_HISTORY[0];

function hostOf(raw: string): string {
  try {
    return new URL(raw.startsWith("http") ? raw : `https://${raw}`).host;
  } catch {
    return raw;
  }
}

/** youtube.com/watch?v=, youtu.be/, and /embed/ links all resolve to a video id */
function youtubeId(raw: string): string | null {
  try {
    const u = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    if (!/(^|\.)youtube\.com$/.test(u.hostname) && u.hostname !== "youtu.be") return null;
    if (u.hostname === "youtu.be") return u.pathname.slice(1) || null;
    if (u.pathname === "/watch") return u.searchParams.get("v");
    if (u.pathname.startsWith("/embed/")) return u.pathname.replace("/embed/", "");
    return null;
  } catch {
    return null;
  }
}

function NavButton({ label, disabled, onClick }: { label: string; disabled?: boolean; onClick: () => void }) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className="w-5 h-5 flex items-center justify-center border text-[10px] transition-colors disabled:opacity-30"
      style={{ borderColor: "var(--c-cyan-dim)", color: "var(--c-text-dim)" }}
    >
      {label}
    </button>
  );
}

export default function BrowserApp() {
  const [stack, setStack] = useState<string[]>([HOME]);
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState(HOME);
  const [loading, setLoading] = useState(false);
  const loadTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (loadTimer.current) clearTimeout(loadTimer.current);
  }, []);

  const url = stack[index];
  const page = BROWSER_PAGES[url] ?? DEFAULT_BROWSER_PAGE;
  const ytId = youtubeId(url);

  const navigate = (target: string) => {
    if (!target.trim()) return;
    if (loadTimer.current) clearTimeout(loadTimer.current);
    setInput(target);
    setLoading(true);
    loadTimer.current = setTimeout(() => {
      setStack((s) => [...s.slice(0, index + 1), target]);
      setIndex((i) => i + 1);
      setLoading(false);
    }, 450 + Math.random() * 350);
  };

  const goBack = () => {
    if (index === 0) return;
    setIndex((i) => i - 1);
    setInput(stack[index - 1]);
  };

  const goForward = () => {
    if (index >= stack.length - 1) return;
    setIndex((i) => i + 1);
    setInput(stack[index + 1]);
  };

  const reload = () => navigate(url);

  return (
    <>
      <TUIHeader>
        <span>BROWSER</span>
        <span style={{ color: loading ? "var(--c-amber)" : "var(--c-cyan)" }}>
          {loading ? "LOADING…" : "SESSION ACTIVE"}
        </span>
      </TUIHeader>
      <TUIWindow>
        <div className="flex items-center gap-1.5">
          <NavButton label="◄" disabled={index === 0} onClick={goBack} />
          <NavButton label="►" disabled={index >= stack.length - 1} onClick={goForward} />
          <NavButton label="⟳" onClick={reload} />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && navigate(input)}
            spellCheck={false}
            className="flex-1 min-w-0 border px-1.5 py-0.5 text-[10px] bg-transparent outline-none"
            style={{ borderColor: "var(--c-cyan-dim)", color: "var(--c-text)" }}
          />
        </div>

        <TUIDivider />

        {loading ? (
          <div className="flex items-center gap-1.5 text-[11px]" style={{ color: "var(--c-text-dim)" }}>
            <span>connecting to {hostOf(input)}</span>
            <TUICursor />
          </div>
        ) : ytId ? (
          <div className="flex flex-col gap-1.5">
            <div className="text-[11px] font-semibold" style={{ color: "var(--c-text)" }}>
              {page.title}
            </div>
            <div className="w-full aspect-video border" style={{ borderColor: "var(--c-cyan-dim)" }}>
              <iframe
                key={ytId}
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${ytId}?rel=0`}
                title={page.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-1.5">
            <div className="text-[11px] font-semibold" style={{ color: "var(--c-text)" }}>
              {page.title}
            </div>
            <div className="flex flex-col gap-1 text-[10px]" style={{ color: "var(--c-text-dim)" }}>
              {page.lines.map((line, i) => (
                <div key={i}>· {line}</div>
              ))}
            </div>
          </div>
        )}

        <TUIDivider />

        <div className="text-[9px] uppercase tracking-widest" style={{ color: "var(--c-text-dim)" }}>
          Bookmarks
        </div>
        <div className="flex flex-col gap-0.5">
          {BROWSER_HISTORY.map((h) => (
            <button
              key={h}
              onClick={() => navigate(h)}
              className="text-left truncate hover:opacity-80"
              style={{ color: h === url ? "var(--c-amber)" : "var(--c-text-dim)" }}
            >
              · {h}
            </button>
          ))}
        </div>
      </TUIWindow>
    </>
  );
}
