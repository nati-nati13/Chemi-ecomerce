"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface Props {
  src: string;
  alt: string;
  tone: [string, string];
  /** monogram glyph shown on the gradient fallback */
  glyph?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Resilient editorial image: a warm duotone gradient + serif monogram always
 * sits behind the photo, so a failed/blocked remote image still reads as
 * intentional rather than broken.
 */
export function ProductImage({
  src,
  alt,
  tone,
  glyph = "A",
  className,
  sizes = "(max-width: 768px) 50vw, 25vw",
  priority,
}: Props) {
  const [ok, setOk] = useState(true);

  return (
    <div
      className={cn("relative overflow-hidden bg-card", className)}
      style={{
        backgroundImage: `linear-gradient(150deg, ${tone[0]}, ${tone[1]})`,
      }}
    >
      <span
        className="display pointer-events-none absolute inset-0 flex items-center justify-center text-[7rem] leading-none text-gold/15 select-none"
        aria-hidden
      >
        {glyph}
      </span>
      {ok && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setOk(false)}
          className="object-cover transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
      )}
    </div>
  );
}
