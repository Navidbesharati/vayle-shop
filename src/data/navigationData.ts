import type { Category } from "../types";

export const categories: Category[] = [
  {
    id: "olive-oil",
    name: "روغن زیتون",
    colorClass: "text-green-700",
    subCategories: [
      { id: "olive-oil-virgin", name: "روغن زیتون بکر" },
      { id: "olive-oil-extra-virgin", name: "روغن زیتون فرابکر" },
      { id: "olive-oil-cooking", name: "روغن زیتون مخصوص پخت‌وپز" },
      { id: "olive-oil-flavored", name: "روغن زیتون طعم‌دار" },
    ],
  },
 {
    id: "olives",
    name: "انواع زیتون",
    colorClass: "text-red-800",
    subCategories: [
      { id: "green-olive", name: "زیتون سبز" },
      { id: "black-olive", name: "زیتون سیاه" },
      { id: "pitted-olive", name: "زیتون بدون هسته" },
      { id: "marinated-olive", name: "زیتون پرورده" },
    ],
  },
  {
    id: "pomegranate-paste",
    name: "رب انار",
    colorClass: "text-orange-500",
    subCategories: [
      { id: "sour-pomegranate-paste", name: "رب انار ترش" },
      { id: "sweet-sour-pomegranate-paste", name: "رب انار ملس" },
      { id: "sweet-pomegranate-paste", name: "رب انار شیرین" },
      { id: "local-pomegranate-paste", name: "رب انار محلی" },
    ],
  },
  {
    id: "tea-herbal",
    name: "چای و دمنوش",
    colorClass: "text-blue-700",
    subCategories: [
      { id: "black-tea", name: "چای سیاه" },
      { id: "green-tea", name: "چای سبز" },
      { id: "herbal-tea", name: "دمنوش گیاهی" },
      { id: "flavored-tea", name: "چای طعم‌دار" },
    ],
  },
  {
    id: "natural-products",
    name: "محصولات طبیعی",
    colorClass: "text-green-500",
    subCategories: [
      { id: "natural-vinegar", name: "سرکه طبیعی" },
      { id: "pickles", name: "ترشیجات" },
      { id: "syrup-seasoning", name: "شیره و چاشنی" },
      { id: "organic-products", name: "محصولات ارگانیک" },
    ],
  },
];
