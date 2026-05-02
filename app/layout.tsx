import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Browser Session Backup — Never lose browser tabs again",
  description: "Automatically backs up all open browser tabs and windows, with one-click restore after crashes. For developers and researchers who work with many tabs."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6365d51b-cd85-4354-9d15-98fa1a67653f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
