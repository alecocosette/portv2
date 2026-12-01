import type { Metadata } from "next";
import Link from "next/link";
import StarBackground from "../components/StarBackground";

export const metadata: Metadata = {
  title: "Image License | Alejandro Jaimes",
  description: "Copyright and usage terms for photos of Alejandro Jaimes on alejaimes.dev.",
};

export default function LicensePage() {
  return (
    <div className="relative min-h-screen p-8 flex flex-col items-center text-white">
      <StarBackground />
      <main className="max-w-3xl w-full bg-[#0d0d26] rounded-2xl p-6 md:p-10 space-y-6 mt-10">
        <h1 className="text-3xl md:text-5xl font-bold">Image License</h1>
        <p className="text-lg leading-relaxed">
          All photos of Alejandro Jaimes on alejaimes.dev are © Alejandro Jaimes. All rights reserved.
        </p>
        <p className="text-lg leading-relaxed">
          You may not copy, edit, or republish these images without written permission. Sharing a link to
          this site is always fine.
        </p>
        <h2 className="text-2xl md:text-3xl font-bold">Requesting permission</h2>
        <p className="text-lg leading-relaxed">
          To use a photo, email{" "}
          <a href="mailto:ale@alejaimes.dev" className="underline hover:text-emerald-300">
            ale@alejaimes.dev
          </a>{" "}
          with the image you want and how you plan to use it.
        </p>
        <Link href="/" className="inline-block underline hover:text-emerald-300">
          ← Back to alejaimes.dev
        </Link>
      </main>
    </div>
  );
}
