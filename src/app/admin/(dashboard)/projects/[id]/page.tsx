import { notFound } from "next/navigation";
import { ProjectEditor } from "@/components/admin/ProjectEditor";
import { readDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const db = await readDb();
  const project = db.projects.find((p) => p.id === id);
  if (!project) {
    notFound();
  }
  return <ProjectEditor initial={project} />;
}
