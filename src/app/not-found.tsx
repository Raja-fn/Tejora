import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="shell flex min-h-[100svh] flex-col items-start justify-center gap-8">
      <h1 className="font-display text-h2 font-semibold">
        This page got <span className="serif-accent text-gold-gradient">scrolled past.</span>
      </h1>
      <Button href="/" size="lg">
        Back to the homepage
      </Button>
    </main>
  );
}
