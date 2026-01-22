import { Accordion } from "@/ui/accordion";
import { LineItem } from "@/lib/types";
import { LineItemRow } from "@/components/line-item-row";

export function LineItemList({ items, expanded = false }: { items: LineItem[]; expanded?: boolean }) {
  const expandedValues = expanded ? items.map((item) => String(item.index)) : undefined;
  const accordionProps = expanded
    ? { type: "multiple" as const, defaultValue: expandedValues }
    : { type: "single" as const, collapsible: true };

  return (
    <Accordion {...accordionProps} className="space-y-3">
      {items.map((item) => (
        <LineItemRow key={`${item.index}-${item.description}`} item={item} />
      ))}
    </Accordion>
  );
}
