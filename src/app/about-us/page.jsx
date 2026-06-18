"use client";

import Image from "next/image";
import Link from "next/link";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const BG_COLOR = "#B998B3";
const TEXT_COLOR = "#431B3C";
const ACCENT_COLOR = "#FFD700";
const CARD_BG = "#FFFFFF";

// ============================================================================
// PAGE 1: Who We Are Section (Image Left, Text Right)
// ============================================================================
const whoWeAreData = {
  heading: "Who we are",
  paragraph: "Vanilla, Saffron Imports is based in San Francisco, California. We are direct importers of saffron and vanilla beans.\n\nFrom the very start of our business, our main passion and interest was to deliver the highest quality saffron and vanilla to our customers. We made this passion our tagline \"Our Reputation is Quality\". This simple tagline symbolizes our philosophy to this day - satisfied customers through the highest quality products and an honest, straightforward business/customer relationship.",
  imageUrl: "https://af0466fa0268755e7793.cdn6.editmysite.com/uploads/b/af0466fa0268755e779362d6cb915630ce2872b16d14c3aaff372188d74f7824/Screen%20Shot%202024-04-08%20at%208.10.17%20PM_1712599920.png?width=2400&optimize=medium",
  alt: "Vanilla and Saffron Imports team",
};

// ============================================================================
// PAGE 2: Why Choose Our Brand Section (Image Left, Text Right)
// ============================================================================
const whyChooseData = {
  heading: "Why choose our brand over others?",
  paragraph: "Without a doubt we sell the best saffron in the United States. We do this by demanding from the saffron cooperative in Afghanistan that our Sargol Saffron meets our strict specifications which are:\n\n• ISO standard 3632 for Category 1 Saffron (190 minimum)\n• Our coloring strength must be minimum 230 to 250 +\n• Our saffron threads are 3/8\" to 1/2\" in length. We only use the part of the stigma that has saffron. As a result, our saffron is free of any impurities.\n\nAs for our vanilla beans, we buy them directly from the field, thus assuring excellent quality and price. Most of our vanilla extract comes from our own vanilla beans. All of our extracts are processed in California",
  imageUrl: "https://af0466fa0268755e7793.cdn6.editmysite.com/uploads/b/af0466fa0268755e779362d6cb915630ce2872b16d14c3aaff372188d74f7824/best_saffron_1712598965.jpg?width=2400&optimize=medium",
  alt: "High quality saffron and vanilla beans",
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_COLOR }}>
      
      {/* About Us Container */}
      <div className="px-8 py-16">
        <div className="max-w-7xl mx-auto">
          
          {/* Page Title */}
        
        
          {/* ===== PAGE 1: Who We Are Section ===== */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            {/* Left Side - Image */}
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={whoWeAreData.imageUrl}
                alt={whoWeAreData.alt}
                width={600}
                height={500}
                className="w-full h-auto object-cover"
              />
            </div>
            
            {/* Right Side - Text */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: TEXT_COLOR }}>
                {whoWeAreData.heading}
              </h2>
              <div className="space-y-4">
                {whoWeAreData.paragraph.split('\n\n').map((para, idx) => (
                  <p key={idx} className="text-lg leading-relaxed" style={{ color: TEXT_COLOR }}>
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* ===== PAGE 2: Why Choose Our Brand Section ===== */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - Image */}
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: TEXT_COLOR }}>
                {whyChooseData.heading}
              </h2>
              <div className="space-y-4">
                {whyChooseData.paragraph.split('\n\n').map((para, idx) => (
                  <p key={idx} className="text-lg leading-relaxed whitespace-pre-line" style={{ color: TEXT_COLOR }}>
                    {para}
                  </p>
                ))}
              </div>
            </div>
            
            {/* Right Side - Image */}
            <div className="order-1 lg:order-2 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={whyChooseData.imageUrl}
                alt={whyChooseData.alt}
                width={600}
                height={500}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Call to Action Section */}
          <div className="text-center mt-24 pt-8 border-t" style={{ borderColor: TEXT_COLOR + "40" }}>
            <p className="text-xl mb-6" style={{ color: TEXT_COLOR }}>
              Experience the quality that has made us the most trusted name in vanilla and saffron since 1978.
            </p>
            <Link
              href="/shop"
              className="inline-block px-10 py-3 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
              style={{ backgroundColor: TEXT_COLOR, color: BG_COLOR }}
            >
              Shop Our Products →
            </Link>
          </div>
          
        </div>
      </div>
      
    </div>
  );
}