"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProjectImage({
  src,
  alt,
  number,
  priority = false,
  className = ""
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`projectImage projectFallback ${className}`}
        role="img"
        aria-label={alt}
      >
        <span>{number}</span>

        <svg viewBox="0 0 240 150" aria-hidden="true">
          <rect x="12" y="12" width="216" height="126" rx="14" />
          <path d="M12 42h216" />
          <path d="M29 27h2M43 27h2M57 27h2" />
          <path d="M38 110l33-29 25 19 39-46 66 61" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`projectImage ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 760px) 92vw, 620px"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
