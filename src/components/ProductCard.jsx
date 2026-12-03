"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ProductModal from "./ProductModal";

export default function ProductCard({ p, priority = false }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <article className="card r">
        <div className="art">
          <Image
            src={p.image}
            alt={`${p.name} – ${p.type}`}
            width={520}
            height={520}
            sizes="(max-width: 620px) 90vw, (max-width: 1200px) 45vw, 520px"
            priority={priority}
          />
        </div>
        <div>
          <span className="tag">{p.type}</span>
          <h3>
            <button
              type="button"
              className="stretch stretch-btn"
              aria-haspopup="dialog"
              onClick={() => setOpen(true)}
            >
              <bdi>{p.name}</bdi>
            </button>
          </h3>
          <p>{p.desc}</p>
          <div className="tg">
            {p.tags.map((t) => (
              <i key={t}>{t}</i>
            ))}
          </div>
          <div className="ft">
            <Link href={`/products/${p.slug}`} className="more">
              مشخصات بیشتر ←
            </Link>
            <Link href={`/contact?product=${p.slug}`} className="inq">
              استعلام
            </Link>
          </div>
        </div>
      </article>
      {open && <ProductModal p={p} onClose={() => setOpen(false)} />}
    </>
  );
}
