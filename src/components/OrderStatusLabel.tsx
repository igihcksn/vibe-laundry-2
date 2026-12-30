// Label status pesanan dengan pasangan warna kontras tinggi dan ikon penjelas.

import { CheckCircle2, Clock, Loader2, XCircle } from 'lucide-react';
import { ORDER_STATUSES, type OrderStatus } from '../config.ts';

interface OrderStatusLabelProps {
  status: OrderStatus;
}

export function OrderStatusLabel({ status }: OrderStatusLabelProps) {
  const meta = ORDER_STATUSES[status] ?? ORDER_STATUSES.pending;

  const renderIcon = () => {
    switch (status) {
      case 'pending':
        return <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
      case 'diproses':
        return <Loader2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
      case 'selesai':
        return <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
      case 'dibatalkan':
        return <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
      default:
        return <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium whitespace-nowrap ${meta.badgeClass}`}
    >
      {renderIcon()}
      <span>{meta.label}</span>
    </span>
  );
}
