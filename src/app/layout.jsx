import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { ThemeProvider } from "@/context/ThemeContext";
import { Poppins } from "next/font/google";
import "./globals.css";

// ✅ Load Poppins font
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

// ✅ Metadata
export const metadata = {
  title: "Buildfy",
  description: "A modern UPSC preparation platform built with Next.js and Tailwind CSS",
};

// ✅ Root Layout
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} font-sans min-h-screen bg-background antialiased transition-colors duration-300`}
      >
        <ThemeProvider>
          <div className="relative flex min-h-screen flex-col">
            {/* Navbar */}
            <Navbar />

            {/* Main Content */}
            <main className="flex-1 pt-16">
              {children}
            </main>
            {/* Footer */}
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
