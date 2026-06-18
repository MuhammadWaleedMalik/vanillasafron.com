"use client";

import Image from "next/image";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const BG_LIGHT = "#B998B3";

// ============================================================================
// DOCUMENTS IMAGES ARRAY - All images come from this single array
// ============================================================================
const documentsImages = [
  {
    id: 1,
    imageUrl: "/1.png",
    alt: "Saffron Certificate of Analysis",
    title: "Saffron Certificate of Analysis",
  },
  {
    id: 2,
    imageUrl: "/2.png",
    alt: "Vanilla Bean Quality Report",
    title: "Vanilla Bean Quality Report",
  },
  {
    id: 3,
    imageUrl: "/3.png",
    alt: "Organic Certification Document",
    title: "Organic Certification Document",
  },
  {
    id: 4,
    imageUrl: "/4.png",
    alt: "Import/Export Documentation",
    title: "Import/Export Documentation",
  },
];

// ============================================================================
// MAIN DOCUMENTS PAGE COMPONENT
// ============================================================================
export default function DocumentsPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_LIGHT }}>
      
      {/* Documents Container */}
      <div className="px-8 py-12">
        <div className="max-w-7xl mx-auto">
          

          {/* Document Images - Full width each */}
          <div className="space-y-8">
            {documentsImages.map((doc) => (
              <div
                key={doc.id}
                className="w-full rounded-2xl overflow-hidden shadow-lg"
              >
                <Image
                  src={doc.imageUrl}
                  alt={doc.alt}
                  width={1920}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
            ))}
          </div>
          
        </div>
      </div>
      
    </div>
  );
}