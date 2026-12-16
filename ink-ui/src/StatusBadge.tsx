import { Badge } from '@mantine/core';

/** An order's status. Add your own statuses in css/ink.css ("App parts: order status"). */
export type Status = 'quote' | 'open' | 'shipped' | 'invoiced' | 'late';

const LABEL: Record<Status, string> = {
  quote: 'Quote',
  open: 'Open',
  shipped: 'Shipped',
  invoiced: 'Invoiced',
  late: 'Late',
};

/** The word carries the meaning; the badge's colour lets a list be scanned (Ink UI's status badges,
 *  css/ink.css). A quote is a bare paper frame: it is not a sale. Late is magenta and always says Late. */
export function StatusBadge({ status, children }: { status: Status; children?: string }) {
  return (
    <Badge variant="filled" className="ink-status" data-status={status}>
      {children ?? LABEL[status]}
    </Badge>
  );
}
