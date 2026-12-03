"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";

export default function ProductModal({ p, onClose }) {
  const box = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const titleId = useId();

  useEffect(() => {
    const opener = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    box.current?.querySelector(".x")?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        closeRef.current();
        return;
      }
      if (e.key !== "Tab" || !box.current) return;
      const f = box.current.querySelectorAll("a[href], button:not([disabled])");
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      opener?.focus?.();
    };
  }, []);

  return createPortal(
    <div
      className="pm-ov"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="pm"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={box}
      >
        <button type="button" className="x" aria-label="بستن" onClick={onClose}>
          ✕
        </button>
        <div className="art">
          <Image
            src={p.image}
            alt={`${p.name} – ${p.type}`}
            width={520}
            height={520}
            sizes="(max-width: 620px) 60vw, 340px"
          />
        </div>
        <div className="pm-b">
          <span className="tag">{p.type}</span>
          <h2 id={titleId}>
            <bdi>{p.name}</bdi>
          </h2>
          <p>{p.desc}</p>
          <dl className="pm-sp">
            {p.specs.slice(0, 4).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="pm-cta">
            <Link
              className="btn"
              href={`/products/${p.slug}`}
              onClick={onClose}
            >
              مشخصات بیشتر
            </Link>
            <Link
              className="btn g"
              href={`/contact?product=${p.slug}`}
              onClick={onClose}
            >
              استعلام
            </Link>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
