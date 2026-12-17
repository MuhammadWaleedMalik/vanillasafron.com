import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  icons: {"icon":"/vanillasafron.ico"},

  title: "vanillasafron",
  description: "High-quality Vanilla and Saffron Imports",
};

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/context/CartContext";
import { NotificationProvider } from "@/context/NotificationContext";
import { AuthProvider } from "@/context/AuthContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}>
        <div data-domain-logo={true} style={{padding:"8px clamp(12px, 4vw, 56px)",borderBottom:"1px solid #d9dde3",background:"#fbfcfd",color:"#161d25"}}><a href="/" aria-label="vanillasafron.com home" style={{display:"inline-flex",alignItems:"center",gap:8,color:"inherit",fontWeight:700,textDecoration:"none"}}><img src="/vanillasafron.ico" alt="" width="32" height="32" style={{objectFit:"contain"}} />vanillasafron.com</a></div>
        
        <NotificationProvider>
          <AuthProvider>
            <CartProvider>
              <Header />
              <main className="flex-grow">
                {children}
              </main>
              <Footer />
            </CartProvider>
          </AuthProvider>
        </NotificationProvider>
      </body>
    </html>
  );
}
