import { cn } from "@/lib/utils";

interface SeedPhraseGridProps {
  words: string[];
  revealed?: boolean;
  className?: string;
}

export function SeedPhraseGrid({ words, revealed = true, className }: SeedPhraseGridProps) {
  return (
    <div
      className={cn("grid grid-cols-3 gap-2", className)}
      data-testid="seed-phrase-grid"
    >
      {words.map((word, index) => (
        <div
          key={index}
          className={cn(
            "relative flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2.5 select-none",
            !revealed && "blur-sm"
          )}
          data-testid={`seed-word-${index + 1}`}
        >
          <span className="text-xs font-medium text-muted-foreground tabular-nums w-4">
            {index + 1}
          </span>
          <span className="text-sm font-mono font-medium text-card-foreground">
            {revealed ? word : "••••••"}
          </span>
        </div>
      ))}
    </div>
  );
}
