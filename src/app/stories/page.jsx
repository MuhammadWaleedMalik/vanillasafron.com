"use client";

import Image from "next/image";
import { useState } from "react";

// ============================================================================
// COLORS
// ============================================================================
const PRIMARY_COLOR = "#431B3C";
const BG_LIGHT = "#B998B3";
const TEXT_DARK = "#431B3C";

// ============================================================================
// BLOG DATA (UPDATED WITH YOUR IMAGES)
// ============================================================================
const blogArticlesData = [
  {
    id: 1,
    title: "Saffron Powder Guide",
    category: "Saffron",
    imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/LYLJZ4MNJPT4F7TURYL73JGG.jpeg",
  },
  {
    id: 2,
    title: "Saffron Packaging & Storage",
    category: "Saffron",
    imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/XA7D6CBQMZUB2DLUHY7VIVQU.jpeg",
  },
  {
    id: 3,
    title: "Using Measuring Tools for Saffron",
    category: "Saffron",
    imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/ILPWLU4ZNZPRXXBFGDODW43J.png",
  },
  {
    id: 4,
    title: "Saffron Prep Kit Essentials",
    category: "Saffron",
    imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/HEGXPTGMBFXRZHN2NJX5Z22D.jpeg",
  },
  {
    id: 5,
    title: "Madagascar Vanilla Extract",
    category: "Vanilla",
    imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/HZ2RHAG6ZWQ4T7ZELNLBOPEE.png",
  },
  {
    id: 6,
    title: "Ground Vanilla Beans",
    category: "Vanilla",
    imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/7VKKRIY6PRB2IYI2YF3KPSKL.jpeg",
  },
  {
    id: 7,
    title: "Paella Cooking Essentials",
    category: "Cooking",
    imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/FV3XLMBXVJLNFAKN3C3BOFDU.png",
  },
  {
    id: 8,
    title: "Lobster Mushroom Uses",
    category: "Mushrooms",
    imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/XBO424V43UKNZYXCSUZL3EVR.png",
  },
  {
    id: 9,
    title: "Orange Extract in Recipes",
    category: "Extracts",
    imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/BEPU7KVMXPSZDIY34WBUX2U5.jpeg",
  },
  {
    id: 10,
    title: "Chocolate Extract Flavoring",
    category: "Extracts",
    imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/LAZLXSWXQWBYRR34RX73CYQF.png",
  },
  {
    id: 11,
    title: "Mexican Vanilla Extract",
    category: "Vanilla",
    imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/7VJQYYKJZA3JE7UOOZGADSVM.png",
  },
  {
    id: 12,
    title: "Premium Saffron Threads",
    category: "Saffron",
    imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/B7VUYUAXW24DVBNR5V7B5W3R.jpeg",
  },
  {
    id: 13,
    title: "Complete Saffron Kit",
    category: "Saffron",
    imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/LAFLZH6NS54UFROU6YKMNDBL.png",
  },
  {
    id: 14,
    title: "Planifolia Vanilla Beans",
    category: "Vanilla",
    imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/ATI57D55EWV3G37Q2YJIERBU.png",
  },
  {
    id: 15,
    title: "Tahitian Vanilla Extract",
    category: "Vanilla",
    imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/OHCZSJVCHK5DD7B5XRHX7UKW.png",
  },
  {
    id: 16,
    title: "Rough Cut Vanilla Beans",
    category: "Vanilla",
    imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/ILPWLU4ZNZPRXXBFGDODW43J.png",
  },
  {
    id: 17,
    title: "Shiitake Mushrooms",
    category: "Mushrooms",
    imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/FV3XLMBXVJLNFAKN3C3BOFDU.png",
  },
  {
    id: 18,
    title: "Cepes Mushrooms",
    category: "Mushrooms",
    imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/7VJQYYKJZA3JE7UOOZGADSVM.png",
  },
];

// ============================================================================
// COMPONENT
// ============================================================================
export default function StoriesPage() {
  const [filterCategory, setFilterCategory] = useState("All");

  const categories = ["All", "Saffron", "Vanilla", "Extracts", "Mushrooms"];

  const filteredArticles =
    filterCategory === "All"
      ? blogArticlesData
      : blogArticlesData.filter(
        (article) => article.category === filterCategory
      );

  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_LIGHT }}>
      <div className="px-8 py-12 max-w-7xl mx-auto">

        {/* Header */}
        <h1
          className="text-5xl font-bold mb-6"
          style={{ color: PRIMARY_COLOR }}
        >
          BLOG
        </h1>

        {/* Filter Buttons */}
        <div className="flex gap-4 mb-10 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className="px-4 py-2 rounded-full text-sm font-semibold"
              style={{
                backgroundColor:
                  filterCategory === cat ? PRIMARY_COLOR : "white",
                color: filterCategory === cat ? "white" : TEXT_DARK,
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              className="group cursor-pointer hover:-translate-y-2 transition"
            >
              <div className="h-64 overflow-hidden rounded-2xl mb-4 bg-white">
                <Image
                  src={article.imageUrl}
                  alt={article.title}
                  width={400}
                  height={300}
                  className="w-full h-full object-contain group-hover:scale-105 transition"
                />
              </div>

              <span className="text-xs font-semibold text-gray-700">
                {article.category}
              </span>

              <h3
                className="text-lg font-bold mt-2"
                style={{ color: PRIMARY_COLOR }}
              >
                {article.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}