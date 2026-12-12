import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Workshops, build sessions, hackathons and community meetups — spaces to learn, build and connect at Salesforce Campus Club.",
};

export default function EventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
