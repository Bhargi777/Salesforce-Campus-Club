import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "AgentBlazer Club",
  description: "A student community exploring salesforce and technology",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
