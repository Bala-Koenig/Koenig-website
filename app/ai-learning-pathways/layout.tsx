import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Learning Pathways — Role-Based AI Training | Koenig Solutions",
  description: "Pick your role, not a course title. Time-boxed, 6-12 week AI learning pathways for Leaders, Everyone, Governance & Risk, and Technical Roles — built from real Koenig Solutions courses.",
  openGraph: {
    title: "AI Learning Pathways — Role-Based AI Training | Koenig Solutions",
    description: "Time-boxed, 6-12 week AI learning pathways for Leaders, Everyone, Governance & Risk, and Technical Roles — built from real Koenig Solutions courses.",
    siteName: "Koenig Solutions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Learning Pathways — Role-Based AI Training | Koenig Solutions",
    description: "Time-boxed, 6-12 week AI learning pathways for Leaders, Everyone, Governance & Risk, and Technical Roles.",
  },
};

export default function AiLearningPathwaysLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
