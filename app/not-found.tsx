import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Container className="py-24 text-center md:py-36">
      <p className="text-xs font-medium uppercase tracking-[0.24em] text-sage-deep">
        Error 404
      </p>
      <h1 className="mt-4 text-5xl sm:text-6xl">This page seems to have wandered off</h1>
      <p className="mx-auto mt-5 max-w-md text-lg text-muted">
        The page you’re looking for doesn’t exist or may have moved. Let’s get you back
        to something you can use.
      </p>
      <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
        <Button href="/shop" size="lg">
          Explore the collection
        </Button>
        <Button href="/" variant="secondary" size="lg">
          Back to home
        </Button>
      </div>
    </Container>
  );
}
