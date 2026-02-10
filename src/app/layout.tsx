import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
    title: {
        default: "Universal Kids | Best Toy Importers & Wholesale Toys in Sri Lanka",
        template: "%s | Universal Kids"
    },
    description: "Looking for the best toy brand in Sri Lanka? Universal Kids is the leading wholesale toy importer offering ride-on cars, jeeps, bikes, and educational toys for toy shops island-wide.",
    keywords: [
        "toys shop in sri lanka",
        "best toy brand in sri lanka",
        "toy importers in sri lanka",
        "wholesale toys in sri lanka",
        "ride-on cars sri lanka",
        "baby products sri lanka",
        "kids electric cars sri lanka",
        "toy jeep sri lanka"
    ],
    authors: [{ name: "Universal Kids" }],
    openGraph: {
        title: "Universal Kids | Best Wholesale Toy Importer in Sri Lanka",
        description: "Your #1 source for wholesale toys in Sri Lanka. From ride-on cars to baby products, we supply the best toy shops island-wide.",
        url: "https://universalkids.lk",
        siteName: "Universal Kids",
        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "Universal Kids - Wholesale Toy Importer Sri Lanka",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Universal Kids | Wholesale Toys & Baby Products Sri Lanka",
        description: "Premium wholesale toys and baby products in Sri Lanka. Best prices for retailers.",
        images: ["/og-image.png"],
    },
    icons: {
        icon: "/icon.png",
    },
    alternates: {
        canonical: "https://universalkids.lk",
    },
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WholesaleStore",
        "name": "Universal Kids",
        "image": "https://universalkids.lk/og-image.png",
        "description": "Leading wholesale toy importer in Sri Lanka, specializing in ride-on cars, jeeps, and baby products.",
        "url": "https://universalkids.lk",
        "address": {
            "@type": "PostalAddress",
            "addressCountry": "LK"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "addressCountry": "LK"
        },
        "potentialAction": {
            "@type": "SearchAction",
            "target": "https://universalkids.lk/?s={search_term_string}",
            "query-input": "required name=search_term_string"
        }
    };

    return (
        <html lang="en">
            <body>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
