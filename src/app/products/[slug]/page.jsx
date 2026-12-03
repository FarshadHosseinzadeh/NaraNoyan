import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ProductGallery from "@/components/ProductGallery";
import VideoEmbed from "@/components/VideoEmbed";
import { PRODUCTS, getProduct, getRelated } from "@/data/products";
import { SITE, SITE_URL } from "@/data/site";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.name} – ${p.type}`,
    description: `${p.name} (${p.type}) از نارا نویان، نماینده انحصاری Hyundai در ایران. ${p.desc} برای استعلام قیمت و دریافت کاتالوگ تماس بگیرید.`,
    path: `/products/${p.slug}`,
  });
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const images = [p.image, ...(p.gallery || [])];
  const related = getRelated(p.slug, 3);
  const waHref = `${SITE.whatsapp}?text=${encodeURIComponent(
    `سلام، درباره ${p.name} سؤال داشتم.`,
  )}`;

  const product = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.desc,
    category: p.type,
    image: images.map((s) => `${SITE_URL}${s}`),
    url: `${SITE_URL}/products/${p.slug}`,
    brand: { "@type": "Brand", name: p.brand },
  };

  return (
    <>
      <div className="v" id="v-product">
        <div
          className="w ph mx-auto max-w-[1160px] px-5"
          style={{ paddingBottom: 70 }}
        >
          <span className="eb">
            <Link href="/products">محصولات</Link>
          </span>

          <div className="pd">
            <div className="dgb">
              <ProductGallery images={images} alt={`${p.name} – ${p.type}`} />
              <div>
                <span className="tag">{p.type}</span>
                <h1
                  style={{
                    fontSize: 22,
                    direction: "ltr",
                    textAlign: "right",
                    lineHeight: 2,
                    fontWeight: 700,
                    margin: 0,
                  }}
                >
                  <bdi>{p.name}</bdi>
                </h1>
                <p style={{ color: "var(--mut)", margin: "6px 0" }}>{p.desc}</p>
                <div className="tg">
                  <i>{p.brand}</i>
                  {p.tags.map((t) => (
                    <i key={t}>{t}</i>
                  ))}
                </div>
                <div className="cta" style={{ marginTop: 20 }}>
                  <Link className="btn" href={`/contact?product=${p.slug}`}>
                    درخواست استعلام
                  </Link>
                  {p.catalog ? (
                    <a className="btn g" href={p.catalog} download>
                      دانلود کاتالوگ
                    </a>
                  ) : (
                    <Link className="btn g" href={`/contact?product=${p.slug}`}>
                      درخواست کاتالوگ
                    </Link>
                  )}
                </div>
                {p.catalog && (
                  <p className="cat-n">
                    فایل PDF{p.catalogSize ? ` – حجم: ${p.catalogSize}` : ""}
                  </p>
                )}
              </div>
            </div>

            {p.aparat && (
              <section className="ps" aria-labelledby="ps-video">
                <h2 id="ps-video">فیلم معرفی</h2>
                <VideoEmbed aparat={p.aparat} title={p.name} poster={p.image} />
              </section>
            )}

            <section className="ps" aria-labelledby="ps-specs">
              <h2 id="ps-specs">مشخصات بیشتر</h2>
              <table className="spt">
                <tbody>
                  {p.specs.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>

          {related.length > 0 && (
            <section className="rel-w" aria-labelledby="rel-h">
              <h2 id="rel-h">مدل‌های مرتبط</h2>
              <div className="rel">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/products/${r.slug}`}
                    className="rel-i"
                  >
                    <Image src={r.image} alt="" width={96} height={96} />
                    <span>
                      <b>
                        <bdi>{r.name}</bdi>
                      </b>
                      <small>{r.type}</small>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
        <JsonLd data={product} />
        <JsonLd
          data={breadcrumbLd([
            { name: "خانه", path: "/" },
            { name: "محصولات", path: "/products" },
            { name: p.name, path: `/products/${p.slug}` },
          ])}
        />
      </div>

      {/* نوار ثابت پایین (فقط موبایل) */}
      <div className="pbar">
        <Link className="btn" href={`/contact?product=${p.slug}`}>
          درخواست استعلام
        </Link>
        <a
          className="btn wa"
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          واتساپ
        </a>
      </div>
    </>
  );
}
