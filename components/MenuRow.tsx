import type { MenuItem } from "@/data/site";

type MenuRowProps = {
  item: MenuItem;
};

export function MenuRow({ item }: MenuRowProps) {
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_72px_48px] items-baseline gap-3 border-t border-[color:rgb(28_28_28_/_0.18)] py-2.5 text-[16px] leading-tight sm:grid-cols-[minmax(0,1fr)_88px_56px]">
      <span className="min-w-0 pr-2">{item.name}</span>
      <span className="text-right text-[14px] uppercase tracking-[0.02em] text-muted">
        {item.measure ?? ""}
      </span>
      <span className="text-right font-bold tabular-nums text-primary">
        {item.price}
      </span>
    </li>
  );
}
