import StatusBadge from "@/components/common/StatusBadge";
import { useApp } from "@/context/AppContext";

export default function ValuesTable({ values }) {
  const { t, language } = useApp();

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[560px] border-collapse text-start text-[12px]">
        <thead>
          <tr className="bg-muted/60 text-[10.5px] uppercase tracking-wide text-muted-foreground">
            <th className="px-3 py-2 text-start font-semibold">{t("marker")}</th>
            <th className="px-3 py-2 text-start font-semibold">{t("value")}</th>
            <th className="px-3 py-2 text-start font-semibold">{t("unit")}</th>
            <th className="px-3 py-2 text-start font-semibold">{t("referenceRange")}</th>
            <th className="px-3 py-2 text-start font-semibold">{t("status")}</th>
          </tr>
        </thead>
        <tbody>
          {values.map((value) => (
            <tr key={value.key} className="border-t border-border">
              <td className="px-3 py-2.5 font-medium">{language === "ur" ? value.nameUr : value.name}</td>
              <td className="px-3 py-2.5 font-heading text-[13px] font-semibold">{value.value}</td>
              <td className="px-3 py-2.5 text-muted-foreground">{value.unit}</td>
              <td className="px-3 py-2.5 text-muted-foreground">{value.ref}</td>
              <td className="px-3 py-2.5">
                <StatusBadge status={value.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}