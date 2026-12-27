import "./globals.css";
import Script from "next/script";

export const metadata = {
  title: "GainerTron",
  description: "Find GainerTron on social media.",
};

const analyticsId = "G-K13V2QG4J1";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${analyticsId}');`}
        </Script>
      </body>
    </html>
  );
}
