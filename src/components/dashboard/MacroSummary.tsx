interface MacroSummaryProps {
  protein: number;
  carbs: number;
  fat: number;
}

const macros = [
  { key: "protein", label: "Protein", color: "bg-[hsl(var(--protein))]" },
  { key: "carbs", label: "Carbs", color: "bg-[hsl(var(--carbs))]" },
  { key: "fat", label: "Fat", color: "bg-[hsl(var(--fat))]" },
] as const;

export function MacroSummary({ protein, carbs, fat }: MacroSummaryProps) {
  const values = { protein, carbs, fat };

  return (
    <div className="grid grid-cols-3 gap-3">
      {macros.map(({ key, label, color }) => (
        <div key={key} className="rounded-2xl bg-card p-4 text-center shadow-sm">
          <div className={`mx-auto mb-2 h-2 w-10 rounded-full ${color}`} />
          <p className="text-lg font-bold">{Math.round(values[key])}g</p>
          <p className="text-xs text-muted-foreground font-medium">{label}</p>
        </div>
      ))}
    </div>
  );
}
