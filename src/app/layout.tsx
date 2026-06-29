import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazir",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "گجت‌شاپ | فروشگاه آنلاین گجت و محصولات دیجیتال",
    template: "%s | گجت‌شاپ",
  },
  description:
    "گجت‌شاپ، مرجع خرید آنلاین هدفون، اسمارت‌واچ، پاوربانک و گجت‌های خانه هوشمند با بهترین قیمت و کیفیت.",
  keywords: ["گجت", "هدفون", "اسمارت‌واچ", "پاوربانک", "خانه هوشمند", "فروشگاه آنلاین"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
