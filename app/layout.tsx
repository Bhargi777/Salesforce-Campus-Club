import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: {
    default: "AGENTBLAZER CLUB",
    template: "%s | Agentblazer",
  },
  description:
    "Agentblazer is a student community exploring Salesforce, Agentforce, AI and technology — where ideas become experiences.",
  keywords: ["Agentblazer", "Salesforce", "Agentforce", "AI", "student community", "tech club"],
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
