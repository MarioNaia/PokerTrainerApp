import Link from "next/link";

export default function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <header className="mb-8">
      <Link href="/" className="text-sm text-red-300">
        ← Back home
      </Link>
      <h1 className="text-4xl font-black mt-4">{title}</h1>
      <p className="text-white/70 mt-2">{subtitle}</p>
    </header>
  );
}