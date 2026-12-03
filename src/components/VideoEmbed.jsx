"use client";

import Image from "next/image";
import { useState } from "react";

// هم کد خالی آپارات را می‌پذیرد و هم لینک کامل (aparat.com/v/CODE یا embed/videohash/CODE)
function aparatId(v) {
  if (!v) return "";
  const s = String(v).trim();
  const m = s.match(/(?:videohash\/|\/v\/)([A-Za-z0-9]+)/);
  return m ? m[1] : /^[A-Za-z0-9]+$/.test(s) ? s : "";
}

// iframe آپارات فقط بعد از کلیک لود می‌شود تا سرعت صفحه پایین نیاید.
export default function VideoEmbed({ aparat, title, poster }) {
  const id = aparatId(aparat);
  const [on, setOn] = useState(false);
  if (!id) return null;

  return (
    <div className="vf">
      {on ? (
        <iframe
          src={`https://www.aparat.com/video/video/embed/videohash/${id}/vt/frame?autoplay=true`}
          title={`فیلم معرفی ${title}`}
          allow="autoplay; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="vf-btn"
          onClick={() => setOn(true)}
          aria-label={`پخش فیلم معرفی ${title}`}
        >
          {poster && (
            <Image
              src={poster}
              alt=""
              fill
              sizes="(max-width: 900px) 90vw, 760px"
            />
          )}
          <span className="vf-play" aria-hidden="true" />
          <span className="vf-t">پخش فیلم معرفی</span>
        </button>
      )}
    </div>
  );
}
