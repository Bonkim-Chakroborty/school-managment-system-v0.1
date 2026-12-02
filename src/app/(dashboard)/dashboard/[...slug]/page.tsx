import { notFound } from "next/navigation";
import { ModulePlaceholder } from "@/components/dashboard/module-placeholder";
import { isModulePageKey } from "@/lib/i18n/dictionaries";

export default function DashboardModulePlaceholderPage({
  params,
}: {
  params: { slug: string[] };
}) {
  const key = params.slug.join("/");

  if (!isModulePageKey(key)) {
    notFound();
  }

  return <ModulePlaceholder moduleKey={key} />;
}
