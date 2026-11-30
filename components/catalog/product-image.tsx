"use client";

import Image from "next/image";
import { useState } from "react";

type ProductImageProps = {
  src: string | null;
  name: string;
  type: "PIZZA" | "REFRESCO";
  className: string;
  fallbackClassName: string;
};

export function ProductImage({
  src,
  name,
  type,
  className,
  fallbackClassName,
}: ProductImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <div
        aria-label={`Imagen no disponible: ${name}`}
        className={fallbackClassName}
        role="img"
      >
        {type === "PIZZA" ? "🍕" : "🥤"}
      </div>
    );
  }

  return (
    <Image
      alt={name}
      className={className}
      height={360}
      onError={() => setFailedSrc(src)}
      unoptimized
      src={src}
      width={640}
    />
  );
}
