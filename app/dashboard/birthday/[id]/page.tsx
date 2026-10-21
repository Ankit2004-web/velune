import { PageShell } from "@/components/layout/page-shell";
import { BirthdayManageClient } from "@/components/dashboard/birthday-manage-client";

export default async function BirthdayManagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <PageShell>
      <BirthdayManageClient id={id} />
    </PageShell>
  );
}
