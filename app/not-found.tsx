import Link from "next/link";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className="bg-paper pt-36 pb-24 md:pt-44">
        <div className="container-site">
          <h1 className="heading-section max-w-2xl text-ink">
            This table isn’t <em className="text-accent">set.</em>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink/80">
            The page you’re after doesn’t exist, or it has moved.
          </p>
          <Link
            href="/"
            className="mt-10 inline-flex items-center justify-center bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Back to the home page
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
