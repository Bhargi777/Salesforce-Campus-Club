import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: {
    default: "SALESFORCE CAMPUS CLUB",
    template: "%s | Salesforce Campus Club",
  },
  description:
    "Salesforce Campus Club is a student community exploring Salesforce, Agentforce, AI and technology — where ideas become experiences.",
  keywords: ["Salesforce Campus Club", "Salesforce", "Agentforce", "AI", "student community", "tech club"],
  icons: {
    icon: "/images/club logo.jpg",
    shortcut: "/images/club logo.jpg",
    apple: "/images/club logo.jpg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
