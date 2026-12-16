import { Anton, Lexend } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const lexend = Lexend({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-lexend",
});

export const metadata = {
  title: "Muhammad Amirul Iqmal - Creative Portfolio",
  description: "Creative portfolio by Muhammad Amirul Iqmal bin Zaini",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${anton.variable} ${lexend.variable}`}>
        {children}
      </body>
    </html>
  );
}