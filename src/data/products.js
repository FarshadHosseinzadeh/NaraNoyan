export const BRANDS = ["Hyundai", "Hitachi", "SB", "iHunter"];

/*
  فیلدهای اختیاری هر محصول (خالی = آن بخش در سایت نمایش داده نمی‌شود یا حالت جایگزین دارد):
  - gallery:     تصاویر اضافه، مثلاً ["/images/sb-3000-2.webp", "/images/sb-3000-3.webp"]
  - aparat:      کد یا لینک ویدیوی آپارات، مثلاً "AbCd123" یا "https://www.aparat.com/v/AbCd123"
  - catalog:     مسیر فایل PDF داخل public، مثلاً "/catalogs/sb-3000.pdf"
  - catalogSize: حجم فایل برای نمایش کنار دکمه، مثلاً "۲٫۴ مگابایت"
  - specs:       جدول مشخصات به شکل [عنوان، مقدار]؛ ۴ مورد اول داخل modal هم نمایش داده می‌شود.
                 (فعلاً فقط از اطلاعات موجود ساخته شده؛ مشخصات واقعی را جایگزین کنید.)
*/
export const PRODUCTS = [
  {
    slug: "hyundai-mib-10",
    brand: "Hyundai",
    image: "/images/m10.webp",
    name: "Hyundai MIB-10",
    type: "سورتر ارزی – ریالی",
    desc: "جداسازی ارز و ریال در یک نوبت، با ۱۳ ارز پیش‌فرض.",
    tags: ["۲ خانه", "۱۳ ارز پیش‌فرض"],
    gallery: [],
    aparat: "",
    catalog: "",
    catalogSize: "",
    specs: [
      ["برند", "Hyundai"],
      ["نوع دستگاه", "سورتر ارزی – ریالی"],
      ["تعداد خانه", "۲ خانه"],
      ["ارزهای پیش‌فرض", "۱۳ ارز"],
    ],
  },
  {
    slug: "hyundai-mib-11",
    brand: "Hyundai",
    image: "/images/m11.webp",
    name: "Hyundai MIB-11 (1+1)",
    type: "سورتر Fitness",
    desc: "دو خانه با قابلیت سورتینگ و ارزیابی کیفیت اسکناس.",
    tags: ["۲ خانه", "فیتنس"],
    gallery: [],
    aparat: "",
    catalog: "",
    catalogSize: "",
    specs: [
      ["برند", "Hyundai"],
      ["نوع دستگاه", "سورتر Fitness"],
      ["تعداد خانه", "۲ خانه"],
      ["قابلیت", "سورتینگ و ارزیابی کیفیت اسکناس"],
    ],
  },
  {
    slug: "sb-3000",
    brand: "SB",
    image: "/images/s3.webp",
    name: "SB-3000 (2+1)",
    type: "سورتر Fitness",
    desc: "سورتر فیتنس ۳ خانه.",
    tags: ["۳ خانه", "فیتنس"],
    gallery: [],
    aparat: "",
    catalog: "",
    catalogSize: "",
    specs: [
      ["برند", "SB"],
      ["نوع دستگاه", "سورتر Fitness"],
      ["تعداد خانه", "۳ خانه"],
      ["قابلیت", "فیتنس"],
    ],
  },
  {
    slug: "sb-5000",
    brand: "SB",
    image: "/images/s5.webp",
    name: "SB-5000 (Full 5)",
    type: "سورتر Fitness کامل",
    desc: "سورتر فیتنس ۵ خانه برای مراکز با حجم کار بالا.",
    tags: ["۵ خانه", "فیتنس"],
    gallery: [],
    aparat: "",
    catalog: "",
    catalogSize: "",
    specs: [
      ["برند", "SB"],
      ["نوع دستگاه", "سورتر Fitness کامل"],
      ["تعداد خانه", "۵ خانه"],
      ["قابلیت", "فیتنس"],
    ],
  },
];

export const getProduct = (slug) => PRODUCTS.find((p) => p.slug === slug);

// مدل‌های مرتبط: اول هم‌برند، بعد بقیه
export const getRelated = (slug, n = 3) => {
  const cur = getProduct(slug);
  const others = PRODUCTS.filter((p) => p.slug !== slug);
  others.sort((a, b) => Number(b.brand === cur?.brand) - Number(a.brand === cur?.brand));
  return others.slice(0, n);
};
