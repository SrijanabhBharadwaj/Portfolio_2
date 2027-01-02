"use client";

/* eslint-disable @next/next/no-img-element */

import {
  useCallback,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  HERO_PHOTOS,
  HERO_PHOTO_TILT_QUERY,
  MAX_PHOTO_TILT_DEGREES,
  PHOTO_CARD_SHADOW,
  PHOTO_STACK_SLOTS,
} from "@/data/heroPhotos";
import { useMediaQuery } from "@/lib/useMediaQuery";

type Tilt = {
  readonly x: number;
  readonly y: number;
};

const ZERO_TILT: Tilt = { x: 0, y: 0 };

export function HeroPhotoStack() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState<Tilt>(ZERO_TILT);
  const canTilt = useMediaQuery(HERO_PHOTO_TILT_QUERY);

  const cycle = useCallback(() => {
    setActiveIndex((current) => (current + 1) % HERO_PHOTOS.length);
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      cycle();
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!canTilt) return;
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Math.max(-0.5, Math.min(0.5, x)),
      y: Math.max(-0.5, Math.min(0.5, y)),
    });
  };

  const handlePointerLeave = () => {
    if (!canTilt) return;
    setTilt(ZERO_TILT);
  };

  const rotateX = (-tilt.y * 2 * MAX_PHOTO_TILT_DEGREES).toFixed(2);
  const rotateY = (tilt.x * 2 * MAX_PHOTO_TILT_DEGREES).toFixed(2);

  return (
    <div className="relative mx-auto flex w-full max-w-md flex-col items-center gap-4">
      <div
        role="button"
        tabIndex={0}
        aria-label={`Photo stack showing photo ${
          activeIndex + 1
        } of ${
          HERO_PHOTOS.length
        }. Press Enter or Space to see the next photo.`}
        onClick={cycle}
        onKeyDown={handleKeyDown}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full cursor-pointer touch-manipulation select-none px-6 pb-8 pt-6"
        style={{ WebkitTapHighlightColor: "transparent" }}
      >
        <div className="relative aspect-[4/5] w-full">
          {HERO_PHOTOS.map((photo, index) => {
            const position =
              (index - activeIndex + HERO_PHOTOS.length) % HERO_PHOTOS.length;
            const slot = PHOTO_STACK_SLOTS[position] ?? PHOTO_STACK_SLOTS[0];
            const isTop = position === 0;

            const cardStyle: CSSProperties = {
              zIndex: HERO_PHOTOS.length - position,
              transform: `translate3d(${slot.x}px, ${slot.y}px, 0) rotate(${slot.rotate}deg)`,
            };

            const tiltStyle: CSSProperties | undefined =
              isTop && canTilt
                ? {
                    transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
                  }
                : undefined;

            return (
              <div
                key={photo.src}
                aria-hidden={!isTop}
                className="absolute inset-0 transition-transform duration-500 ease-out will-change-transform"
                style={cardStyle}
              >
                <div
                  className="h-full w-full overflow-hidden rounded-[8px] border border-structure bg-surface transition-transform duration-200 ease-out"
                  style={{ ...tiltStyle, boxShadow: PHOTO_CARD_SHADOW }}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    draggable={false}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p
        aria-live="polite"
        className="text-[14px] leading-[1.4] font-medium text-ink-muted"
      >
        {activeIndex + 1} / {HERO_PHOTOS.length}
      </p>
    </div>
  );
}
