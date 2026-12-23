import { useEffect, useRef } from "react";

/** The Lighthold run. Plays muted while it is on screen, unless the visitor prefers less motion or paused it. */
export function RunVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let onScreen = false;
    let paused = false;
    // A pause while on screen came from the visitor; one off screen is ours.
    const onPause = () => {
      if (onScreen && !v.ended) paused = true;
    };
    const onPlay = () => {
      paused = false;
    };
    const io = new IntersectionObserver(
      ([e]) => {
        onScreen = e.isIntersecting;
        if (!onScreen) v.pause();
        else if (!paused && !v.ended) v.play().catch(() => {});
      },
      { threshold: 0.5 },
    );
    v.addEventListener("pause", onPause);
    v.addEventListener("play", onPlay);
    io.observe(v);
    return () => {
      io.disconnect();
      v.removeEventListener("pause", onPause);
      v.removeEventListener("play", onPlay);
    };
  }, []);

  return (
    <video
      ref={ref}
      src="/video/lighthold-run.mp4"
      poster="/video/lighthold-run.webp"
      width={1280}
      height={720}
      muted
      playsInline
      controls
      preload="none"
      aria-label="Replay of one Lighthold game, 83 moves without sound: the AI attacker's bot loses to the login's bot, 7 tiles to 13"
    />
  );
}
