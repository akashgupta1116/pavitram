"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="py-24 text-center md:py-36">
      <h1 className="text-5xl sm:text-6xl">Something went wrong</h1>
      <p className="mx-auto mt-5 max-w-md text-lg text-muted">
        We couldn’t load this page. Please try again, and if it keeps happening, message
        us on WhatsApp.
      </p>
      <div className="mt-9 flex justify-center">
        <Button onClick={reset} size="lg">
          Try again
        </Button>
      </div>
    </Container>
  );
}
