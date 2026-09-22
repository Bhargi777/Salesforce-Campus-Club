import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: {
    default: "AgentBlazer Club",
    template: "%s | AgentBlazer",
  },
  description:
    "AgentBlazer is a student community exploring Salesforce, Agentforce, AI and technology — where ideas become experiences.",
  keywords: ["AgentBlazer", "Salesforce", "Agentforce", "AI", "student community", "tech club"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
