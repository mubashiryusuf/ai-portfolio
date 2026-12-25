import Link from "next/link";
import { ui } from "@/data/ui";

export default function NotFound() {
  return (
    <main className="container-page flex min-h-dvh flex-col items-start justify-center gap-8">
      <h1 className="text-4xl sm:text-6xl">{ui.notFound}</h1>
      <Link href="/" className="btn btn-primary">
        {ui.notFoundCta}
      </Link>
    </main>
  );
}
