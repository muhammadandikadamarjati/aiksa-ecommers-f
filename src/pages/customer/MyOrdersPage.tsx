import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { orderApi } from '../../api/services';
import { OrderStatusBadge, PaymentStatusBadge, Spinner, EmptyState, formatPrice } from '../../components/ui';
import { Order } from '../../types';

export const MyOrdersPage = () => {
  const { data: orders, isLoading } = useQuery({
    queryKey: ['myOrders'],
    queryFn: orderApi.getMyOrders,
  });

  if (isLoading) return <div className="flex justify-center py-16"><Spinner /></div>;

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-5">Pesanan Saya</h2>

      {orders?.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag size={48} className="text-gray-200" />}
          title="Belum ada pesanan"
          desc="Mulai pesan layanan AIKSA pertamamu sekarang!"
          action={<Link to="/layanan" className="btn-primary">Lihat Layanan</Link>}
        />
      ) : (
        <div className="space-y-4">
          {orders?.map((order: Order) => (
            <Link key={order.id} to={`/dashboard/orders/${order.id}`}>
              <div className="card p-5 hover:shadow-sm hover:border-blue-100 transition cursor-pointer">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{order.orderNumber}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {new Date(order.createdAt).toLocaleDateString('id-ID', {
                        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
                      })}
                    </p>
                  </div>
                  <OrderStatusBadge status={order.status} />
                </div>

                {/* Items preview */}
                <div className="flex gap-2 mb-3">
                  {order.items?.slice(0, 3).map((item) => (
                    <div key={item.id} className="w-10 h-10 rounded-lg bg-blue-50 overflow-hidden flex-shrink-0">
                      {item.product?.image
                        ? <img src={item.product.image} alt="" className="w-full h-full object-cover" />
                        : <div className="w-full h-full flex items-center justify-center text-blue-200 text-xs font-bold">A</div>}
                    </div>
                  ))}
                </div>

                <p className="text-sm text-gray-500 mb-3 line-clamp-1">
                  {order.items?.map((i) => i.product?.name).join(', ')}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                  <p className="font-bold text-blue-700">{formatPrice(order.totalAmount)}</p>
                  <div className="flex items-center gap-2">
                    {order.payment && <PaymentStatusBadge status={order.payment.status} />}
                    <span className="text-xs text-blue-600 font-medium">Lihat Detail →</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
