import {
  Bricolage_Grotesque,
  Hanken_Grotesk,
  JetBrains_Mono,
  Vazirmatn
} from "next/font/google";
import CustomPointer from "@/components/CustomPointer";
import ThemeScript from "@/components/ThemeScript";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

const body = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap"
});

const persian = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-fa",
  display: "swap"
});

export const metadata = {
  title: "Amirmahdi Moserzadeh — Web & Software Developer",
  description:
    "Portfolio of Amirmahdi Moserzadeh, focused on web development, software, algorithms and problem solving."
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: "#030507"
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      data-theme="dark"
      className={`${display.variable} ${body.variable} ${mono.variable} ${persian.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body>
        <CustomPointer />
        {children}
      </body>
    </html>
  );
}
