import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Join Us",
  description:
    "Join Salesforce Campus Club — a student community learning, building and competing around Salesforce, Agentforce and AI.",
};

export default function JoinLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
