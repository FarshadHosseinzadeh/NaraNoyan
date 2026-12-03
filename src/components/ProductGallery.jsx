"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({ images, alt }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="art">
        <Image
          key={images[i]}
          src={images[i]}
          alt={alt}
          width={520}
          height={520}
          sizes="(max-width: 900px) 90vw, 400px"
          priority={i === 0}
        />
      </div>
      {images.length > 1 && (
        <div className="gth" role="group" aria-label="گالری تصاویر">
          {images.map((s, j) => (
            <button
              key={s}
              type="button"
              className={j === i ? "on" : undefined}
              aria-label={`نمایش تصویر ${j + 1}`}
              aria-pressed={j === i}
              onClick={() => setI(j)}
            >
              <Image src={s} alt="" width={96} height={96} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
