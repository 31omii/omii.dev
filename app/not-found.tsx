import Link from "next/link";
export default function Missing() {
  return (
    <div className="not-found pt-6">
      <h1 className="mb-4 text-2xl font-medium">page not found</h1>
      <Link href="/" className="underline underline-offset-4">
        back home
      </Link>
    </div>
  );
}
