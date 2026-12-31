import { cookies } from "next/headers";
import Client from "@/components/Client";
export default async function Page({
  params,
}: {
  params: Promise<{ path?: string[] }>;
}) {
  return (
    <Client
      path={(await params).path || []}
      initialBN={(await cookies()).get("lang")?.value === "bn"}
    />
  );
}
