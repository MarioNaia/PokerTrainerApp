import Link from "next/link";

type Props = {
  title: string;
  description: string;
  href: string;
  emoji: string;
};

export default function NavCard({ title, description, href, emoji }: Props) {
  return (
    <Link
      href={href}
      className="rounded-3xl bg-white/10 p-5 shadow-lg border border-white/10 hover:bg-white/20 transition"
    >
      <div className="text-4xl mb-4">{emoji}</div>
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="text-sm text-white/70 mt-2">{description}</p>
    </Link>
  );
}