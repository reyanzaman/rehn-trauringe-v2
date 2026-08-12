"use client";

import Image from "next/image";
import {
  type CSSProperties,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";

const materials = [
  {
    id: "yellow",
    label: "Yellow Gold",
    source: "/media/engagement-ring-yellow.png",
  },
  {
    id: "rose",
    label: "Rose Gold",
    source: "/media/engagement-ring-rose.png",
  },
  {
    id: "white",
    label: "White Gold",
    source: "/media/engagement-ring-yellow.png",
  },
] as const;

type MaterialId = (typeof materials)[number]["id"];

export function MaterialExplorer() {
  const [material, setMaterial] = useState<MaterialId>("yellow");
  const comparisonRef = useRef<HTMLDivElement>(null);
  const rangeRef = useRef<HTMLInputElement>(null);
  const revealRef = useRef(48);
  const frameRef = useRef<number | null>(null);

  const commitReveal = (next: number) => {
    const bounded = Math.max(4, Math.min(96, next));
    revealRef.current = bounded;
    comparisonRef.current?.style.setProperty("--reveal", `${bounded}%`);
    if (rangeRef.current) rangeRef.current.value = String(bounded);
  };

  const scheduleReveal = (next: number) => {
    revealRef.current = Math.max(4, Math.min(96, next));
    if (frameRef.current !== null) return;
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = null;
      commitReveal(revealRef.current);
    });
  };

  useEffect(
    () => () => {
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    },
    [],
  );

  const updateRevealFromPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" && event.buttons === 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const next = ((event.clientX - rect.left) / rect.width) * 100;
    scheduleReveal(next);
  };

  const revealStyle = { "--reveal": "48%" } as CSSProperties;

  return (
    <div className="material-explorer">
      <div className="material-explorer__toolbar">
        <div className="material-explorer__prompt">
          <strong>Select your metal</strong>
          <span>Choose a finish to preview the crafted ring.</span>
        </div>
        <div className="material-selector" role="radiogroup" aria-label="Ring material">
          {materials.map((item) => (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={material === item.id}
              data-material={item.id}
              onClick={() => setMaterial(item.id)}
            >
              <span className="material-selector__swatch" aria-hidden="true" />
              <span className="material-selector__copy">
                <strong>{item.label}</strong>
                <small>{material === item.id ? "Selected" : "Select"}</small>
              </span>
              <span className="material-selector__check" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      <div
        ref={comparisonRef}
        className="comparison"
        style={revealStyle}
        onPointerMove={updateRevealFromPointer}
      >
        <div className="comparison__finished" aria-hidden="true">
          {materials.map((item) => (
            <Image
              key={item.id}
              className={`comparison__photo comparison__photo--${item.id}`}
              data-active={material === item.id}
              src={item.source}
              alt=""
              fill
              sizes="(max-width: 760px) 100vw, 92vw"
              quality={90}
            />
          ))}
        </div>

        <div className="comparison__sketch" aria-hidden="true">
          <Image
            src="/media/engagement-ring-sketch.png"
            alt=""
            fill
            sizes="(max-width: 760px) 100vw, 92vw"
            quality={90}
            className="comparison__sketch-base"
          />
          <Image
            src="/media/engagement-ring-sketch.png"
            alt=""
            fill
            sizes="(max-width: 760px) 100vw, 92vw"
            quality={90}
            className="comparison__sketch-setting"
          />
        </div>

        <span className="comparison__label comparison__label--sketch">
          The Sketch
        </span>
        <span className="comparison__label comparison__label--craft">
          The Craft
        </span>
        <div className="comparison__divider" aria-hidden="true">
          <span />
        </div>
        <input
          ref={rangeRef}
          className="comparison__range"
          type="range"
          min="4"
          max="96"
          step="1"
          defaultValue="48"
          aria-label="Reveal sketch or finished ring"
          onInput={(event) => commitReveal(Number(event.currentTarget.value))}
        />
      </div>

      <p className="material-explorer__caption" aria-live="polite">
        {materials.find((item) => item.id === material)?.label} · Move across
        the ring to travel from drawing to finished piece.
      </p>
    </div>
  );
}
