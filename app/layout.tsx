import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prospecta AI — Cold Messages That Get Replies",
  description:
    "Generate human-sounding cold outreach messages for sales, freelancers, and founders.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
