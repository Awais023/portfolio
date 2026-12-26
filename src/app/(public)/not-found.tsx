import Link from "next/link";
import { Container } from "@/components/ui/container";
import { buttonStyles } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <h1 className="font-display text-5xl font-bold">Page not found</h1>
      <p className="mt-4 text-muted-foreground">
        The page you are looking for does not exist.
      </p>
      <Link href="/" className={buttonStyles("primary", "lg", "mt-8")}>
        Back home
      </Link>
    </Container>
  );
}
