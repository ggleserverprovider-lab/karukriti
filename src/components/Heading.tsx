export function Heading({ title, sub }: { title: string; sub?: string }) {
  return (
    <div>
      <h2 className="font-display text-4xl text-primary">{title}</h2>
      <div className="mt-3 h-1 w-24 bg-gold" />
      {sub && <p className="mt-3 text-muted-foreground">{sub}</p>}
    </div>
  );
}
