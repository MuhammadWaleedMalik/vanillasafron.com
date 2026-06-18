"use client";

import { useState } from "react";

// ============================================================================
// COLOR CONSTANT
// ===========================================================================
const PRIMARY_COLOR = "#431B3C";
const SECONDARY_COLOR = "#431B3C";
const ACCENT_COLOR = "#431B3C";
const BG_LIGHT = "#B998B3";
const TEXT_DARK = "#431B3C";

// ============================================================================
// FAQS DATA - Questions and Answers paired together
// ============================================================================
const faqsData = [
  {
    id: 1,
    question: "Why is saffron so expensive?",
    answer: "Saffron is not expensive because you use very little. For example, when you buy an ounce for $99.95*, divided into 670 portions, your cost per portion is 15 cents. Note that only our saffron will yield that many portions because it has 230/255 degrees of coloring strength. Because our saffron is so pure, we recommend that you use 1/3 to 1/2 less of our saffron.\n\n*Price given as an example only, since prices are subject to change without notice. The formula remains the same and you can use it to calculate your cost per portion."
  },
  {
    id: 2,
    question: "What is the difference between saffron threads and powder?",
    answer: "In terms of quality, there is no difference between our saffron powder and threads. If you want powder, we grind it from threads so there is no \"added\" material, in our facility or at the source. When cooking, saffron powder will dissolve faster than threads. If you use threads, you should steep them for at least 20 minutes in a warm liquid in your recipe (ie., water, wine, lemon, milk). There is no need to toast our saffron, because it contains no humidity and it has been completely cured. You may want to crush the threads between your fingers before dropping them in the warm liquid."
  },
  {
    id: 3,
    question: "Where is your saffron from?",
    answer: "Our Saffron is grown in Afghanistan, where they cut out all the impurities (style) according to our specifications. To you the consumer, this means that you will only get pure saffron (stigma)."
  },
  {
    id: 4,
    question: "I don't want to order online. Is there other way to place an order?",
    answer: "Our online ordering system is secure. However, if you feel more comfortable, you can print the order form and fax it with your credit card or mail it in with your credit card, check or money order. You can also phone in your order at (415) 648-8990. No COD's."
  },
  {
    id: 5,
    question: "When will my order be shipped?",
    answer: "All orders received before 2 pm California time, will be shipped the same business day. After 2 pm we will try to ship that day, or the next business day at the latest. You will be notified of any problems or delays with your order via e-mail."
  },
  {
    id: 6,
    question: "Can my order be shipped express?",
    answer: "Yes, we have a 2-4 business days express shipping option for an extra charge. You will find these options as you complete the order form in your shopping cart. This option applies only to continental US. For Hawaii, Alaska, Puerto Rico and Canada, you must choose the appropriate option, clearly marked on the order form."
  },
  {
    id: 7,
    question: "When will my order arrive?",
    answer: "Depending on your location: West Coast: within 2-3 business days. Central: 3-6 business days. East Coast: 7-10 business days."
  },
  {
    id: 8,
    question: "Why don't you accept P.O. boxes?",
    answer: "By shipping via UPS, packages can be tracked from the moment they leave our warehouse until they reach you. However, UPS does not accept P.O. boxes."
  },
  {
    id: 9,
    question: "Do you ship outside the continental US?",
    answer: "Yes, we do. We'll ship to Canada, Alaska, Puerto Rico and Hawaii, at an extra charge. You may select that option on your shopping cart."
  },
  {
    id: 10,
    question: "How can I track my order?",
    answer: "At the end of the business day, you will receive an e-mail notification from UPS with your tracking number. You can track the progress of your package at www.ups.com"
  },
  {
    id: 11,
    question: "How do I return a product?",
    answer: "Send the merchandise back and we will refund you the full cost of the merchandise."
  },
  {
    id: 12,
    question: "Do you sell, share or trade your client data with others?",
    answer: "No. For more information, please refer to our Privacy Policy."
  },
  {
    id: 13,
    question: "Is your server secure?",
    answer: "Yes. All online transactions are handled through SSL (Secure Socket Layers). For more information, please refer to our Privacy Policy."
  }
];

// ============================================================================
// MAIN FAQS PAGE COMPONENT
// ============================================================================
export default function FAQsPage() {
  const [openFaqId, setOpenFaqId] = useState(1);

  const toggleFaq = (id) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  // Split FAQs into two columns (left and right)
  const midPoint = Math.ceil(faqsData.length / 2);
  const leftColumnFaqs = faqsData.slice(0, midPoint);
  const rightColumnFaqs = faqsData.slice(midPoint);

  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_LIGHT }}>

      {/* FAQs Container */}
      <div className="px-8 py-12">
        <div className="max-w-7xl mx-auto">

          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
              Frequently Asked Questions
            </h1>
            <p className="text-xl" style={{ color: TEXT_DARK }}>
              Find answers to common questions about our saffron, vanilla, and ordering process
            </p>
            <div className="w-24 h-1 mx-auto mt-4 rounded-full" style={{ backgroundColor: ACCENT_COLOR }}></div>
          </div>

          {/* FAQs Two-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Left Column */}
            <div className="space-y-6">
              {leftColumnFaqs.map((faq) => (
                <div
                  key={faq.id}
                  className="rounded-2xl overflow-hidden transition-all duration-300"
                  style={{
                    backgroundColor: openFaqId === faq.id ? "white" : "transparent",
                    boxShadow: openFaqId === faq.id ? "0 10px 40px rgba(0,0,0,0.08)" : "none"
                  }}
                >
                  {/* Question Button */}
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left px-6 py-4 flex justify-between items-center transition-all duration-300 hover:bg-orange-50"
                    style={{
                      backgroundColor: openFaqId === faq.id ? "white" : BG_LIGHT,
                      borderBottom: openFaqId === faq.id ? `2px solid ${ACCENT_COLOR}` : `1px solid #E8DCC8`
                    }}
                  >
                    <span className="text-lg font-semibold pr-4" style={{ color: PRIMARY_COLOR }}>
                      {faq.question}
                    </span>
                    <span
                      className="text-2xl font-bold transition-transform duration-300 flex-shrink-0"
                      style={{ color: PRIMARY_COLOR }}
                    >
                      {openFaqId === faq.id ? "−" : "+"}
                    </span>
                  </button>

                  {/* Answer Panel */}
                  <div
                    className={`transition-all duration-300 overflow-hidden ${openFaqId === faq.id ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                      }`}
                  >
                    <div className="px-6 py-5" style={{ backgroundColor: "white" }}>
                      <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {rightColumnFaqs.map((faq) => (
                <div
                  key={faq.id}
                  className="rounded-2xl overflow-hidden transition-all duration-300"
                  style={{
                    backgroundColor: openFaqId === faq.id ? "white" : "transparent",
                    boxShadow: openFaqId === faq.id ? "0 10px 40px rgba(0,0,0,0.08)" : "none"
                  }}
                >
                  {/* Question Button */}
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left px-6 py-4 flex justify-between items-center transition-all duration-300 hover:bg-orange-50"
                    style={{
                      backgroundColor: openFaqId === faq.id ? "white" : BG_LIGHT,
                      borderBottom: openFaqId === faq.id ? `2px solid ${ACCENT_COLOR}` : `1px solid #E8DCC8`
                    }}
                  >
                    <span className="text-lg font-semibold pr-4" style={{ color: PRIMARY_COLOR }}>
                      {faq.question}
                    </span>
                    <span
                      className="text-2xl font-bold transition-transform duration-300 flex-shrink-0"
                      style={{ color: PRIMARY_COLOR }}
                    >
                      {openFaqId === faq.id ? "−" : "+"}
                    </span>
                  </button>

                  {/* Answer Panel */}
                  <div
                    className={`transition-all duration-300 overflow-hidden ${openFaqId === faq.id ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                      }`}
                  >
                    <div className="px-6 py-5" style={{ backgroundColor: "white" }}>
                      <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Still Have Questions Section */}
          <div className="text-center mt-16 pt-8 border-t" style={{ borderColor: "#E8DCC8" }}>
            <h3 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Can't find the answer you're looking for? Please contact our customer service team.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <a
                href="tel:4156488990"
                className="px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: PRIMARY_COLOR, color: "white" }}
              >
                Call Us: (415) 648-8990
              </a>
              <a
                href="/contact"
                className="px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: "transparent", color: PRIMARY_COLOR, border: `2px solid ${PRIMARY_COLOR}` }}
              >
                Email Us
              </a>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}