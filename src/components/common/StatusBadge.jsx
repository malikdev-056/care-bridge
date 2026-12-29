import { STATUS_META } from "@/config/categories";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";

export default function StatusBadge({ status, className }) {
  const { t } = useApp();
  const meta = STATUS_META[status] || STATUS_META.normal;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold",
        meta.className,
        className
      )}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {t(meta.labelKey)}
    </span>
  );
}