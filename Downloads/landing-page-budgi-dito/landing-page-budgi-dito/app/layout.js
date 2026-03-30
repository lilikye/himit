
import "./globals.css";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], 
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={plusJakartaSans.className}>{children}</body>
      <footer className="text-center py-6 mt-10 text-sm text-gray-600">
        © 2026 Budgi. All rights reserved.
      </footer>
    </html>
      
  );
  
}
