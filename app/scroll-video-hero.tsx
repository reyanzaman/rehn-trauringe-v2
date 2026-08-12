"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const FRAME_RATE = 24;
const HALF_FRAME = 1 / (FRAME_RATE * 2);
const SEEK_INTERVAL = 1000 / 30;
const SEEK_TIMEOUT = 240;
const DAMPING = 0.16;

export function ScrollVideoHero() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<number | null>(null);
  const targetTimeRef = useRef(0);
  const easedTimeRef = useRef(0);
  const durationRef = useRef(0);
  const seekInFlightRef = useRef(false);
  const pendingSeekTimeRef = useRef<number | null>(null);
  const lastSeekWriteRef = useRef(0);
  const seekStartedAtRef = useRef(0);
  const storyRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [metadataReady, setMetadataReady] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  const forceStart = useCallback(() => {
    const video = videoRef.current;
    targetTimeRef.current = 0;
    easedTimeRef.current = 0;
    pendingSeekTimeRef.current = null;
    seekInFlightRef.current = false;
    seekStartedAtRef.current = 0;

    if (video) {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // Metadata may not exist yet. loadedmetadata repeats this reset.
      }
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const resetPage = () => {
      window.scrollTo(0, 0);
      setHasScrolled(false);
      storyRefs.current.forEach((story) => {
        story?.style.setProperty("--story-opacity", "0");
        story?.style.setProperty("--story-y", "1.5rem");
      });
      forceStart();
    };

    const updateStory = (progress: number) => {
      const moments = [
        { start: 0.08, hold: 0.23, end: 0.35 },
        { start: 0.34, hold: 0.5, end: 0.64 },
        { start: 0.63, hold: 0.78, end: 0.94 },
      ];

      storyRefs.current.forEach((story, index) => {
        if (!story) return;
        const moment = moments[index];
        const fadeIn = Math.min(1, Math.max(0, (progress - moment.start) / 0.075));
        const fadeOut = Math.min(1, Math.max(0, (moment.end - progress) / 0.09));
        const opacity = Math.min(fadeIn, fadeOut);
        const drift = (1 - opacity) * 24 + (progress - moment.hold) * -18;
        story.style.setProperty("--story-opacity", opacity.toFixed(3));
        story.style.setProperty("--story-y", `${drift.toFixed(2)}px`);
      });
    };

    const writeSeek = (time: number) => {
      const bounded = Math.max(0, Math.min(time, durationRef.current || time));
      const now = performance.now();

      if (
        seekInFlightRef.current &&
        now - seekStartedAtRef.current > SEEK_TIMEOUT
      ) {
        seekInFlightRef.current = false;
      }

      if (seekInFlightRef.current || now - lastSeekWriteRef.current < SEEK_INTERVAL) {
        pendingSeekTimeRef.current = bounded;
        return;
      }

      if (Math.abs(video.currentTime - bounded) < HALF_FRAME) return;

      seekInFlightRef.current = true;
      seekStartedAtRef.current = now;
      lastSeekWriteRef.current = now;
      pendingSeekTimeRef.current = null;

      try {
        video.currentTime = bounded;
      } catch {
        seekInFlightRef.current = false;
        pendingSeekTimeRef.current = bounded;
      }
    };

    const tick = () => {
      frameRef.current = null;
      const delta = targetTimeRef.current - easedTimeRef.current;

      if (Math.abs(delta) <= HALF_FRAME) {
        easedTimeRef.current = targetTimeRef.current;
      } else {
        easedTimeRef.current += delta * DAMPING;
      }

      writeSeek(easedTimeRef.current);

      if (
        Math.abs(targetTimeRef.current - easedTimeRef.current) > HALF_FRAME ||
        pendingSeekTimeRef.current !== null
      ) {
        frameRef.current = window.requestAnimationFrame(tick);
      }
    };

    const requestTick = () => {
      if (frameRef.current === null) {
        frameRef.current = window.requestAnimationFrame(tick);
      }
    };

    const updateTargetFromScroll = () => {
      const duration = durationRef.current;
      if (!duration) return;

      const start = container.offsetTop;
      const range = Math.max(1, container.offsetHeight - window.innerHeight);
      const progress = Math.max(
        0,
        Math.min(1, (window.scrollY - start) / range),
      );

      if (progress > 0.001) setHasScrolled(true);

      targetTimeRef.current = progress * duration;
      updateStory(progress);
      if (progress <= 0) easedTimeRef.current = 0;
      if (progress >= 0.9995) easedTimeRef.current = duration;
      requestTick();
    };

    const onLoadedMetadata = () => {
      durationRef.current = Number.isFinite(video.duration) ? video.duration : 0;
      setMetadataReady(true);
      forceStart();
      updateTargetFromScroll();
    };

    const onSeeked = () => {
      seekInFlightRef.current = false;
      seekStartedAtRef.current = 0;
      const pending = pendingSeekTimeRef.current;
      pendingSeekTimeRef.current = null;

      if (pending !== null && Math.abs(video.currentTime - pending) >= HALF_FRAME) {
        writeSeek(pending);
      }

      requestTick();
    };

    const onScroll = () => updateTargetFromScroll();
    const onResize = () => updateTargetFromScroll();
    const onPageShow = () => resetPage();

    resetPage();
    document.addEventListener("DOMContentLoaded", resetPage);
    window.addEventListener("load", resetPage);
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    video.addEventListener("loadedmetadata", onLoadedMetadata);
    video.addEventListener("seeked", onSeeked);

    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
      onLoadedMetadata();
    }

    return () => {
      document.removeEventListener("DOMContentLoaded", resetPage);
      window.removeEventListener("load", resetPage);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      video.removeEventListener("seeked", onSeeked);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [forceStart]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="scroll-film"
      aria-label="Gold ring viewed from changing angles"
    >
      <div className="scroll-film__stage">
        <video
          ref={videoRef}
          className="scroll-film__video"
          muted
          playsInline
          preload="auto"
          poster="/media/gold-ring-poster.jpg"
          aria-hidden="true"
        >
          <source src="/media/gold-ring-scrub.mp4" type="video/mp4" />
          <source src="/media/gold-ring-original.mp4" type="video/mp4" />
        </video>

        <div
          className="scroll-film__poster"
          data-visible={!metadataReady || !hasScrolled}
          aria-hidden="true"
        />
        <div className="scroll-film__edge-blend" aria-hidden="true" />
        <div className="scroll-film__exit-blend" aria-hidden="true" />

        <div className="scroll-film__stories">
          <div
            ref={(node) => {
              storyRefs.current[0] = node;
            }}
            className="scroll-film__story scroll-film__story--left"
          >
            <span className="scroll-film__ornament" aria-hidden="true" />
            <strong>
              <span>Tradition, held</span>
              <em>in every detail.</em>
            </strong>
            <p>Landau in der Pfalz · Since 1869</p>
          </div>
          <div
            ref={(node) => {
              storyRefs.current[1] = node;
            }}
            className="scroll-film__story scroll-film__story--right scroll-film__story--compact"
          >
            <span className="scroll-film__ornament" aria-hidden="true" />
            <strong>
              <span>Uniquely yours.</span>
              <em>Beautifully made.</em>
            </strong>
            <p>Jewellery · Wedding Rings · Watches</p>
          </div>
          <div
            ref={(node) => {
              storyRefs.current[2] = node;
            }}
            className="scroll-film__story scroll-film__story--center"
          >
            <span className="scroll-film__ornament" aria-hidden="true" />
            <strong>
              <span>For the moments</span>
              <em>you keep.</em>
            </strong>
            <p>Juwelier C. Rehn</p>
          </div>
        </div>
      </div>
    </section>
  );
}
