// Sample data for the Ink UI reference (/ink): order statuses and a few orders.

/** Order status, as the app has it. */
export type Status = 'quote' | 'open' | 'shipped' | 'invoiced' | 'late';
export const STATUS_LABEL: Record<Status, string> = {
  quote: 'Quote',
  open: 'Open',
  shipped: 'Shipped',
  invoiced: 'Invoiced',
  late: 'Late',
};

export const money = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

/** Sample orders used across the reference. */
export const ORDERS: { no: string; customer: string; status: Status; due: string; total: number }[] = [
  { no: '24-1192', customer: 'Harbour Lights Theatre', status: 'open', due: 'Dec 6', total: 1840 },
  { no: '24-1190', customer: 'Fenwick & Daughters', status: 'late', due: 'Nov 28', total: 365.5 },
  { no: '24-1188', customer: 'Oakridge Dental', status: 'shipped', due: 'Dec 2', total: 1260 },
  { no: '24-1185', customer: 'Kettle Press', status: 'invoiced', due: 'Nov 29', total: 2915 },
  { no: 'Q-0412', customer: 'Northgate Library', status: 'quote', due: '—', total: 640 },
];
