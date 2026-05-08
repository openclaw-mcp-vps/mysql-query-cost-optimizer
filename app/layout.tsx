import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MySQL Query Cost Optimizer – Reduce Cloud DB Costs",
  description: "Analyze MySQL slow query logs and get actionable optimizations to cut AWS RDS and Google Cloud SQL costs."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4c5481f9-3caa-4a06-90b5-72eafefe9af5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
