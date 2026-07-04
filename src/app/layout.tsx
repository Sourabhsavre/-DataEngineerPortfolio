import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://sourabhsavre.dev"),
  title: "Sourabh Savre | Data Engineer",
  description: "Professional portfolio of Sourabh Savre, a Data Engineer specializing in PySpark, Apache Spark, Databricks, Delta Lake, and cloud data warehouses. Explore data architectures, pipelines, and case studies.",
  keywords: [
    "Data Engineer",
    "PySpark",
    "Apache Spark",
    "Databricks",
    "Delta Lake",
    "ETL Pipelines",
    "Cloud Data Warehouse",
    "Sourabh Savre",
    "Indore",
    "AWS Glue",
    "Redshift",
  ],
  authors: [{ name: "Sourabh Savre", url: "mailto:sourabhsavre8435@gmail.com" }],
  openGraph: {
    title: "Sourabh Savre | Data Engineer Portfolio",
    description: "Professional portfolio showcasing scalable ETL pipelines, Medallion architecture, and cloud data engineering expertise.",
    url: "https://github.com/sourabhsavre",
    siteName: "Sourabh Savre Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sourabh Savre Data Engineer Portfolio",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sourabh Savre | Data Engineer Portfolio",
    description: "Professional portfolio showcasing scalable ETL pipelines, Medallion architecture, and cloud data engineering expertise.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans bg-lightBg dark:bg-darkBg text-slate-900 dark:text-slate-100 min-h-screen antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
