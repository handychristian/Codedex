import { X, Package, User, MapPin, CreditCard, Truck, Clock } from 'lucide-react';
import type { Order } from '../types/order';
import { formatCurrency, formatDate, getStatusColor } from '../utils/formatters';

interface OrderModalProps {
  order: Order | null;
  onClose: () => void;
}

export const OrderModal = ({ order, onClose }: OrderModalProps) => {
  if (!order) return null;

  const getTimelineProgress = () => {
    switch (order.status) {
      case 'Dikemas':
        return 50;
      case 'Dikirim':
        return 75;
      case 'Selesai':
        return 100;
      default:
        return 25;
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-t-2xl flex items-center justify-between z-10">
          <div>
            <h2 className="text-2xl font-bold">Detail Order</h2>
            <p className="text-indigo-100 mt-1">{order.id}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Status Badge */}
          <div className="flex items-center justify-between">
            <span
              className={`px-4 py-2 inline-flex text-sm font-semibold rounded-full border ${getStatusColor(
                order.status
              )}`}
            >
              {order.status}
            </span>
            <div className="text-sm text-gray-600">
              {formatDate(order.date)}
            </div>
          </div>

          {/* Order Timeline */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-indigo-600" />
              <h3 className="font-semibold text-gray-800">Timeline Order</h3>
            </div>
            <div className="relative">
              <div className="absolute top-0 left-0 h-full w-1 bg-gray-200 rounded-full">
                <div
                  className="bg-gradient-to-b from-indigo-600 to-purple-600 rounded-full transition-all duration-500"
                  style={{ height: `${getTimelineProgress()}%` }}
                />
              </div>
              <div className="space-y-4 ml-6">
                <TimelineItem
                  title="Order Diterima"
                  date={order.timeline.orderReceived}
                  completed
                />
                <TimelineItem
                  title="Pembayaran Dikonfirmasi"
                  date={order.timeline.paymentConfirmed}
                  completed
                />
                <TimelineItem
                  title="Sedang Dikemas"
                  date={order.timeline.packing}
                  completed={!!order.timeline.packing}
                />
                <TimelineItem
                  title="Dikirim"
                  date={order.timeline.shipped}
                  completed={!!order.timeline.shipped}
                />
              </div>
            </div>
          </div>

          {/* Customer Information */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-indigo-600" />
              <h3 className="font-semibold text-gray-800">Informasi Customer</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Nama</p>
                <p className="font-medium text-gray-900">{order.customer.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Nomor Telepon</p>
                <p className="font-medium text-gray-900">{order.customer.phone}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-gray-600 mb-1">Alamat Lengkap</p>
                <div className="flex items-start gap-2">
                  <MapPin className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  <p className="font-medium text-gray-900">
                    {order.customer.address.street}, {order.customer.address.city},{' '}
                    {order.customer.address.province} {order.customer.address.postalCode}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Package className="w-5 h-5 text-indigo-600" />
              <h3 className="font-semibold text-gray-800">Detail Produk</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium text-gray-900">{order.product.name}</p>
                  <p className="text-sm text-gray-600">SKU: {order.product.sku}</p>
                  <p className="text-sm text-gray-600">{order.product.variant}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">
                    {formatCurrency(order.product.pricePerItem)}
                  </p>
                  <p className="text-sm text-gray-600">× {order.product.quantity}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Breakdown */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <CreditCard className="w-5 h-5 text-indigo-600" />
              <h3 className="font-semibold text-gray-800">Rincian Pembayaran</h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">{formatCurrency(order.payment.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Ongkir</span>
                <span className="font-medium">{formatCurrency(order.payment.shipping)}</span>
              </div>
              {order.payment.discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Diskon</span>
                  <span className="font-medium">-{formatCurrency(order.payment.discount)}</span>
                </div>
              )}
              <div className="border-t border-gray-200 pt-2 mt-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-900 text-lg">Total</span>
                  <span className="font-bold text-xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    {formatCurrency(order.payment.total)}
                  </span>
                </div>
              </div>
              <div className="pt-2">
                <span className="text-sm text-gray-600">Metode Pembayaran: </span>
                <span className="text-sm font-medium text-gray-900">{order.paymentMethod}</span>
              </div>
            </div>
          </div>

          {/* Shipping Information */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Truck className="w-5 h-5 text-indigo-600" />
              <h3 className="font-semibold text-gray-800">Informasi Pengiriman</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Kurir</span>
                <span className="font-medium text-gray-900">{order.shipping.courier}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Nomor Resi</span>
                <span className="font-mono font-medium text-gray-900">{order.shipping.awbNumber}</span>
              </div>
              {order.shipping.notes && (
                <div className="pt-2 border-t border-gray-200">
                  <p className="text-sm text-gray-600 mb-1">Catatan</p>
                  <p className="text-sm italic text-gray-900">"{order.shipping.notes}"</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 px-6 py-4 rounded-b-2xl border-t border-gray-200">
          <button
            onClick={onClose}
            className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-[1.02]"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

interface TimelineItemProps {
  title: string;
  date?: Date;
  completed: boolean;
}

const TimelineItem = ({ title, date, completed }: TimelineItemProps) => {
  return (
    <div className="flex items-start gap-3">
      <div
        className={`w-3 h-3 rounded-full mt-1 flex-shrink-0 ${
          completed
            ? 'bg-gradient-to-br from-indigo-600 to-purple-600'
            : 'bg-gray-300'
        }`}
      />
      <div>
        <p
          className={`font-medium ${
            completed ? 'text-gray-900' : 'text-gray-400'
          }`}
        >
          {title}
        </p>
        {date && (
          <p className="text-sm text-gray-500">{formatDate(date)}</p>
        )}
      </div>
    </div>
  );
};
