// The hero visual: Stylus drawings that take turns, each arriving and leaving in its own way.
// Images come from brand/gen-diagrams.mjs. Every entrance is a CSS animation named by the
// scene's `fx` (see "Stage" in site.css); this file only decides whose turn it is.
import { useEffect, useRef, useState } from "react";

type Scene = { title: string; fx: string } & ({ img: string } | { tiles: string[] });

const SCENES: Scene[] = [
  { title: "Harvest now, decrypt later", fx: "blur", img: "harvest" },
  {
    title: "Parts of a sandbox",
    fx: "pop",
    tiles: ["laptop", "scan", "approval", "csp-wall", "hash", "bundle", "publisher-key", "registry", "capabilities"],
  },
  { title: "The same file, opened two ways", fx: "wipe", img: "two-ways" },
  { title: "Offline storage", fx: "iris", img: "vault" },
  { title: "Cloud platform", fx: "rise", img: "cloud-platform" },
  { title: "A key split across three devices", fx: "blinds", img: "split-key" },
  {
    title: "Diagram gallery",
    fx: "flip",
    tiles: ["topology", "site-verify", "ci-cd", "identity-flow", "security-key", "http2-server", "contract-map", "ach", "e2e"],
  },
  { title: "Server rack", fx: "zoom", img: "rack" },
  { title: "High-availability cluster", fx: "slant", img: "ha-cluster" },
  { title: "Lighthold board", fx: "drop", img: "board" },
];

const HOLD_MS = 4600;

export function Stage() {
  const [now, setNow] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  // The other scenes' images wait until the page itself has loaded.
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const box = useRef<HTMLDivElement>(null);

  const show = (i: number) => {
    if (i === now) return;
    setPrev(now);
    setNow(i);
  };

  useEffect(() => {
    const go = () => setReady(true);
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => window.removeEventListener("load", go);
  }, []);

  // No turns while the stage is scrolled away.
  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !ready || !visible) return;
    const t = window.setTimeout(() => {
      setPrev(now);
      setNow((now + 1) % SCENES.length);
    }, HOLD_MS);
    return () => window.clearTimeout(t);
  }, [now, playing, ready, visible]);

  return (
    <div className="stage" ref={box} role="group" aria-label="Security diagrams drawn by ETS">
      <div className="stage__view">
        {SCENES.map((s, i) => {
          if (!ready && i !== 0) return null;
          const state = i === now ? (prev === null ? "still" : "in") : i === prev ? "out" : "idle";
          return (
            <div key={s.title} className={`scene fx-${s.fx}`} data-state={state} aria-hidden={i !== now}>
              {"img" in s ? (
                <img src={`/diagrams/${s.img}.webp`} alt={`Diagram: ${s.title}`} width={1400} height={1000} />
              ) : (
                <div className="scene__tiles" role="img" aria-label={`Nine drawings: ${s.title}`}>
                  {s.tiles.map((t, n) => (
                    <img key={t} src={`/diagrams/t-${t}.webp`} alt="" width={440} height={400}
                      style={{ "--n": n, "--d": (n % 3) + Math.floor(n / 3) } as React.CSSProperties} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="stage__bar">
        <span className="stage__title">{SCENES[now].title}</span>
        <div className="stage__dots">
          {SCENES.map((s, i) => (
            <button key={s.title} type="button" aria-label={`Show ${s.title}`} aria-current={i === now} onClick={() => show(i)} />
          ))}
        </div>
        <button className="stage__play" type="button" onClick={() => setPlaying(!playing)}>
          {playing ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  );
}
