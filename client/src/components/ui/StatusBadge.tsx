export default function StatusBadge({ status }: { status: string }) {
  let colorClass = "";
  
  switch (status.toLowerCase()) {
    case "high":
    case "pending":
    case "danger":
      colorClass = "bg-destructive/10 text-destructive border-destructive/20";
      break;
    case "medium":
    case "scheduled":
    case "warning":
      colorClass = "bg-warning/10 text-warning border-warning/20";
      break;
    case "low":
    case "repaired":
    case "success":
      colorClass = "bg-success/10 text-success border-success/20";
      break;
    default:
      colorClass = "bg-muted text-muted-foreground border-border";
  }

  return (
    <span className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full border ${colorClass}`}>
      {status}
    </span>
  );
}