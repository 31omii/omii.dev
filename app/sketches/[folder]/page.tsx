import { notFound } from "next/navigation";
import { Gallery } from "@/components/gallery";
import { profile } from "@/data/profile";
import { meta } from "@/lib/site";
type Props = { params: Promise<{ folder: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return profile.sketches.map(({ id }) => ({ folder: id }));
}
async function collection({ params }: Props) {
  const { folder } = await params;
  return profile.sketches.find((s) => s.id === folder) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const group = await collection(props);
  return meta(
    group.title,
    group.title + " drawings by " + profile.name,
    "/sketches/" + group.id,
  );
}
export default async function Folder(props: Props) {
  const group = await collection(props);
  return <Gallery key={group.id} group={group} />;
}
