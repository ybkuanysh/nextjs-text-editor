import Link from "next/link";

export default async function Navbar() {
  return (
    <header className="bg-background shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 p-5">
        <Link
          href="/"
          className="flex items-center gap-4 text-foreground hover:text-hover"
        >
          <span className="text-xl font-bold">Editor</span>
        </Link>
        <div className="flex items-center justify-center gap-5"></div>
      </div>
    </header>
  );
}
