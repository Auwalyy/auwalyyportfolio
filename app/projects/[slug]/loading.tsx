import { Container } from "@/components/ui/container";

export default function Loading() {
  return (
    <div className="pt-36 pb-24" role="status" aria-label="Loading case study">
      <Container className="animate-pulse">
        <div className="h-4 w-32 rounded bg-surface-2" />
        <div className="mt-10 h-3 w-40 rounded bg-surface-2" />
        <div className="mt-5 h-12 w-2/3 rounded bg-surface-2" />
        <div className="mt-5 h-5 w-1/2 rounded bg-surface-2" />
        <div className="mt-12 h-80 rounded-xl bg-surface-2" />
      </Container>
    </div>
  );
}
