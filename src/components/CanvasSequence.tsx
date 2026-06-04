"use client";

import { MotionValue, useMotionValueEvent } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

const FRAME_COUNT = 240;
const FRAME_PATH = "/sequence/ezgif-frame-";

type CanvasSequenceProps = {
  scrollYProgress: MotionValue<number>;
};

export default function CanvasSequence({ scrollYProgress }: CanvasSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(1);
  const rafRef = useRef<number | null>(null);
  const [imagesLoaded, setImagesLoaded] = useState(0);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const images = imagesRef.current;
    if (!canvas || images.length === 0) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const boundedIndex = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(index) - 1));
    const image = images[boundedIndex];
    if (!image || !image.complete || image.naturalWidth === 0) return;

    currentFrameRef.current = boundedIndex + 1;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, Math.floor(rect.width));
    const height = Math.max(1, Math.floor(rect.height));

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    context.fillStyle = "#050505";
    context.fillRect(0, 0, width, height);

    const imageRatio = image.naturalWidth / image.naturalHeight;
    const canvasRatio = width / height;
    let drawWidth = width;
    let drawHeight = height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imageRatio) {
      drawWidth = width;
      drawHeight = width / imageRatio;
      offsetY = (height - drawHeight) / 2;
    } else {
      drawHeight = height;
      drawWidth = height * imageRatio;
      offsetX = (width - drawWidth) / 2;
    }

    context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
  }, []);

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let frame = 1; frame <= FRAME_COUNT; frame += 1) {
      const image = new Image();
      image.decoding = "async";
      image.src = `${FRAME_PATH}${frame.toString().padStart(3, "0")}.jpg`;
      image.onload = () => {
        loadedCount += 1;
        setImagesLoaded(loadedCount);
        if (frame === 1) drawFrame(1);
      };
      loadedImages.push(image);
    }

    imagesRef.current = loadedImages;
  }, [drawFrame]);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = window.requestAnimationFrame(() => {
      const easedProgress = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      drawFrame(1 + easedProgress * (FRAME_COUNT - 1));
    });
  });

  useEffect(() => {
    const handleResize = () => drawFrame(currentFrameRef.current);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [drawFrame]);

  return (
    <div className="absolute inset-0 bg-brand-primary">
      {imagesLoaded < 24 && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-brand-primary">
          <div className="h-px w-44 overflow-hidden bg-white/10">
            <div
              className="h-full bg-linear-to-r from-brand-blue to-brand-cyan transition-all duration-300"
              style={{ width: `${Math.min(100, (imagesLoaded / 24) * 100)}%` }}
            />
          </div>
        </div>
      )}
      <canvas
        ref={canvasRef}
        aria-label="Scroll-linked WH-1000XM6 product disassembly sequence"
        className="h-full w-full"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(0,80,255,0.09),transparent_32%),radial-gradient(circle_at_50%_58%,rgba(0,214,255,0.05),transparent_38%),linear-gradient(180deg,rgba(5,5,5,0.08),rgba(5,5,5,0)_30%,rgba(5,5,5,0.18))]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-brand-primary" />
    </div>
  );
}
