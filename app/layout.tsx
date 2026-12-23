import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

export const metadata: Metadata = {
  title: "Chowon Kang · HCI Researcher",
  description:
    "HCI researcher in Seoul studying how AI tools shape what people come to value, and how design can help them keep exploring what matters to them.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-GFX4X7E6XT"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-GFX4X7E6XT');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
