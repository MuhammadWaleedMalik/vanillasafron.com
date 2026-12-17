"use client";

import Image from "next/image";
import Link from "next/link";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#B998B3";
const SECONDARY_COLOR = "#431B3C";
const ACCENT_COLOR = "#FFD700";
const BG_LIGHT = "#FFF8F0";
const TEXT_DARK = "#2C1810";

// ============================================================================
// PAGE 1: Hero Section with Background Image
// ============================================================================
const heroData = {
  heading: "Vanilla, Saffron Imports",
  subheading: "Our Reputation is Quality.",
  ctaText: "Shop All",
  ctaLink: "/products",
  backgroundImageUrl: "https://af0466fa0268755e7793.cdn6.editmysite.com/uploads/b/af0466fa0268755e779362d6cb915630ce2872b16d14c3aaff372188d74f7824/Screen%20Shot%202024-03-27%20at%2012.53.38%20PM_1711540445.png?width=800&optimize=medium&height=480&fit=cover&dpr=1.5",
};

// ============================================================================
// PAGE 2: Featured Products Section
// ============================================================================
const featuredProductsData = {
  heading: "Most populars",
  products: [
    {
      id: 1,
      name: "Planifolia Vanilla Beans",
      price: "US$5.00 - US$99.00",
      imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/HEGXPTGMBFXRZHN2NJX5Z22D.jpeg?width=640&dpr=1.5",
      alt: "Planifolia Vanilla Beans",
    },
    {
      id: 2,
      name: "Saffron Threads",
      price: "US$4.95 - US$89.95",
      imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/BEPU7KVMXPSZDIY34WBUX2U5.jpeg?width=2400&optimize=medium",
      alt: "Saffron Threads",
    },
    {
      id: 3,
      name: "Saffron Envelope - Free Shipping!",
      price: "US$14.00 - US$89.95",
      imageUrl: "https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/HZ2RHAG6ZWQ4T7ZELNLBOPEE.png?width=640&dpr=1.5",
      alt: "Saffron Envelope with Free Shipping",
    },
  ],
};

// ============================================================================
// PAGE 3: Our Story Section
// ============================================================================
const ourStoryData = {
  heading: "Our Story",
  paragraph: "We are the oldest Vanilla and Saffron company on the Web. That is why customers trust our service and quality. Serving happy customers all over the USA since 1978 and online since 1995.",
  imageUrl: "https://af0466fa0268755e7793.cdn6.editmysite.com/uploads/b/af0466fa0268755e779362d6cb915630ce2872b16d14c3aaff372188d74f7824/DSC02413_1712593913.JPG?width=2400&optimize=medium",
  alt: "Vanilla and Saffron story",
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function HomePage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_LIGHT }}>

      {/* ===== PAGE 1: HERO SECTION ===== */}
      <section
        className="relative h-screen min-h-[600px] flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroData.backgroundImageUrl})` }}
      >
        {/* Dark Overlay for text readability */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Content */}
        <div className="relative bg-[#B998B3] text-[#431B3C] z-10 text-center px-8 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-4xl lg:text-5xl font-bold text-[#431B3C]  mb-6 leading-tight tracking-wide">
            {heroData.heading}
          </h1>
          <p className="text-2xl md:text-3xl text-[#431B3C] mb-10 font-light tracking-wide">
            {heroData.subheading}
          </p>
          <Link
            href={heroData.ctaLink}
            className="inline-block px-12 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
            style={{ backgroundColor: PRIMARY_COLOR, color: "white" }}
          >
            {heroData.ctaText} →
          </Link>
        </div>
      </section>

      {/* ===== PAGE 2: FEATURED PRODUCTS SECTION ===== */}
      <section className="py-24 px-8" style={{ backgroundColor: BG_LIGHT }}>
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16" style={{ color: PRIMARY_COLOR }}>
            {featuredProductsData.heading}
          </h2>

          {/* Products Grid - 3 columns with proper spacing */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {featuredProductsData.products.map((product) => (
              <div
                key={product.id}
                className="group cursor-pointer transition-all duration-300 hover:-translate-y-2"
              >
                {/* Product Image */}
                <div className="w-full h-96 overflow-hidden rounded-2xl shadow-lg mb-6">
                  <Image
                    src={product.imageUrl}
                    alt={product.alt}
                    width={500}
                    height={400}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Product Name */}
                <h3 className="text-xl font-semibold text-center mb-3" style={{ color: TEXT_DARK }}>
                  {product.name}
                </h3>

                {/* Product Price */}
                <p className="text-lg text-center font-medium" style={{ color: PRIMARY_COLOR }}>
                  {product.price}
                </p>
              </div>
            ))}
          </div>

          {/* Shop All Button */}
          <div className="text-center mt-16">
            <Link
              href="/products"
              className="inline-block px-10 py-3 rounded-full font-semibold text-base transition-all duration-300 hover:scale-105"
              style={{ backgroundColor: PRIMARY_COLOR, color: "white" }}
            >
              View All Products →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== PAGE 3: OUR STORY SECTION ===== */}
      <section className="py-24 px-8" style={{ backgroundColor: "#B998B3" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - Text Content */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8" style={{ color: "#431B3C" }}>
                {ourStoryData.heading}
              </h2>
              <p className="text-xl leading-relaxed" style={{ color: '#431B3C' }}>
                {ourStoryData.paragraph}
              </p>
              <Link
                href="/about-us"
                className="inline-block mt-10 px-8 py-3 rounded-full font-semibold text-base transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: PRIMARY_COLOR, color: "white" }}
              >
                Learn More About Us →
              </Link>
            </div>

            {/* Right Side - Image */}
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={ourStoryData.imageUrl}
                alt={ourStoryData.alt}
                width={600}
                height={500}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}