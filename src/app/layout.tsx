import type { Metadata } from "next";
import { Outfit, Instrument_Sans } from "next/font/google";
import "@/index.css";
import { Providers } from "./providers";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
});

export const metadata: Metadata = {
    title: "BVIMIT",
    description: "BVIMIT official website",
    icons: {
        icon: "/assets/images/bharati_logo.png",
        shortcut: "/assets/images/bharati_logo.png",
        apple: "/assets/images/bharati_logo.png",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
            <body className={`${outfit.variable} ${instrumentSans.variable} font-sans antialiased`}>
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
