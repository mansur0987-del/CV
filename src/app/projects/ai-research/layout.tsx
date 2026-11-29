import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Code Knowledge Platform | Mansur Kakushkin",
  description: "Enterprise AI knowledge platform used across 10 projects and 5 products at X5, with Graph RAG and MCP access for Codex, OpenCode and other AI agents.",
  alternates: { canonical: "/projects/ai-research" },
  openGraph: {
    title: "AI Code Knowledge Platform | Mansur Kakushkin",
    description: "Enterprise AI knowledge platform used across 10 projects and 5 products at X5, with Graph RAG and MCP access for Codex, OpenCode and other AI agents.",
    url: "/projects/ai-research",
    type: "article",
  },
};

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
