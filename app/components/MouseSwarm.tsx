
"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface MouseSwarmProps {
  children: ReactNode;
}

interface SwarmController {
  start: () => void;
  replay: () => void;
  pause: () => void;
  resume: () => void;
  skip: () => void;
  destroy: () => void;
}

export default function MouseSwarm({ children }: MouseSwarmProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const swarmRef = useRef<SwarmController | null>(null);

  const [paused, setPaused] = useState(false);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let reveal: SwarmController | null = null;

    async function initializeSwarm() {
      try {
        const { createSwarmReveal } = await import("@ruvector/mouse-swarm");

        if (cancelled || !containerRef.current) return;

        reveal = createSwarmReveal({
          root: containerRef.current,
          selector: "[data-swarm-item]",

          cursors: 25,
          interval: 300,
          colors: [
            "#818cf8",
            "#a78bfa",
            "#38bdf8",
            "#c4b5fd",
            "#67e8f9",
          ],
          labels: [
            "Designer",
            "Developer",
            "Creative",
            "Reviewer",
          ],
          cursorSize: 18,
          cursorSpeed: 500,
          botEvery: 3,

          selection: true,
          typeText: true,
          typeWords: 2,
          autoScroll: true,

          
        });

        if (cancelled) {
          reveal.destroy();
          return;
        }

        swarmRef.current = reveal;
        reveal.start();
        setInitialized(true);
      } catch (error) {
        console.error("Mouse Swarm initialization failed:", error);
      }
    }

    void initializeSwarm();

    return () => {
      cancelled = true;
      reveal?.destroy();
      swarmRef.current = null;
    };
  }, []);

  const handlePause = () => {
    const swarm = swarmRef.current;
    if (!swarm) return;

    if (paused) {
      swarm.resume();
      setPaused(false);
    } else {
      swarm.pause();
      setPaused(true);
    }
  };

  const handleReplay = () => {
    swarmRef.current?.replay();
    setPaused(false);
  };

  const handleSkip = () => {
    swarmRef.current?.skip();
    setPaused(false);
  };

  return (
    <>
      <div ref={containerRef} id="mouse-swarm-root" className="relative">
        {children}
      </div>

      {/* Mouse Swarm controls */}
      <div className="fixed bottom-5 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/10 bg-[#111116]/90 p-1.5 shadow-2xl shadow-black/30 backdrop-blur-xl">
        <button
          type="button"
          onClick={handlePause}
          disabled={!initialized}
          className="rounded-full px-4 py-2 text-xs font-medium text-white transition hover:bg-white/10 hover:text-white disabled:opacity-40"
        >
          {paused ? "Resume" : "Pause"}
        </button>

        <button
          type="button"
          onClick={handleReplay}
          disabled={!initialized}
          className="rounded-full bg-indigo-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-400 disabled:opacity-40"
        >
          Replay
        </button>

        <button
          type="button"
          onClick={handleSkip}
          disabled={!initialized}
          className="rounded-full px-4 py-2 text-xs font-medium text-white transition hover:bg-white/10 hover:text-white disabled:opacity-40"
        >
          Skip
        </button>
      </div>
    </>
  );
}
