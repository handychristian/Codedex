import { useState, useMemo } from 'react';
import { Package, Clock, CheckCircle, DollarSign, Plus } from 'lucide-react';
import { StatsCard } from './components/StatsCard';
import { OrderTable } from './components/OrderTable';
import { OrderModal } from './components/OrderModal';
import { SearchFilterBar } from './components/SearchFilterBar';
import type { Order, OrderStatus, DashboardStats } from './types/order';
import { mockOrders } from './data/mockOrders';
import { formatCurrency, generateOrderId } from './utils/formatters';

function App() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'All'>('All');
  const [isSimulating, setIsSimulating] = useState(false);

  // Calculate dashboard stats
  const stats = useMemo((): DashboardStats => {
    const totalOrders = orders.length;
    const processingOrders = orders.filter(
      (o) => o.status === 'Dikemas' || o.status === 'Dikirim'
    ).length;
    const completedOrders = orders.filter((o) => o.status === 'Selesai').length;
    const totalRevenue = orders
      .filter((o) => o.status === 'Selesai')
      .reduce((sum, order) => sum + order.payment.total, 0);
    const successRate = totalOrders > 0 ? (completedOrders / totalOrders) * 100 : 0;

    return {
      totalOrders,
      processingOrders,
      completedOrders,
      totalRevenue,
      trend: 12.5,
      successRate,
    };
  }, [orders]);

  // Filter orders based on search and status
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        searchQuery === '' ||
        order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.product.name.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = statusFilter === 'All' || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, searchQuery, statusFilter]);

  // Simulate new order
  const simulateNewOrder = () => {
    setIsSimulating(true);

    const sampleProducts = [
      { name: 'Kaos Oversize Premium', sku: 'KOP-BLK-L', variant: 'Black, Size L', price: 125000 },
      { name: 'Hoodie Fleece', sku: 'HFL-GRY-M', variant: 'Grey, Size M', price: 225000 },
      { name: 'Celana Chino', sku: 'CCH-NVY-32', variant: 'Navy, Size 32', price: 175000 },
      { name: 'Sweater Rajut', sku: 'SWR-BGE-L', variant: 'Beige, Size L', price: 185000 },
    ];

    const sampleCustomers = [
      {
        name: 'Andi Wijaya',
        phone: '08198765432',
        address: {
          street: 'Jl. Gatot Subroto No. 99',
          city: 'Jakarta',
          province: 'DKI Jakarta',
          postalCode: '12930',
        },
      },
      {
        name: 'Maya Kusuma',
        phone: '08223344556',
        address: {
          street: 'Jl. Pemuda No. 234',
          city: 'Semarang',
          province: 'Jawa Tengah',
          postalCode: '50132',
        },
      },
      {
        name: 'Dimas Prasetyo',
        phone: '08334455667',
        address: {
          street: 'Jl. Veteran No. 45',
          city: 'Surabaya',
          province: 'Jawa Timur',
          postalCode: '60173',
        },
      },
    ];

    const marketplace = Math.random() > 0.5 ? 'Shopee' : 'Tokopedia';
    const product = sampleProducts[Math.floor(Math.random() * sampleProducts.length)];
    const customer = sampleCustomers[Math.floor(Math.random() * sampleCustomers.length)];
    const quantity = Math.floor(Math.random() * 3) + 1;
    const subtotal = product.price * quantity;
    const shipping = Math.floor(Math.random() * 20000) + 10000;
    const discount = Math.random() > 0.7 ? Math.floor(Math.random() * 30000) : 0;
    const total = subtotal + shipping - discount;

    const newOrder: Order = {
      id: generateOrderId(marketplace),
      marketplace,
      date: new Date(),
      customer,
      product: {
        name: product.name,
        sku: product.sku,
        variant: product.variant,
        quantity,
        pricePerItem: product.price,
      },
      payment: {
        subtotal,
        shipping,
        discount,
        total,
      },
      paymentMethod: ['COD', 'VA BCA', 'ShopeePay', 'GoPay'][
        Math.floor(Math.random() * 4)
      ] as any,
      shipping: {
        courier: ['JNE', 'SiCepat', 'J&T', 'Ninja Express'][
          Math.floor(Math.random() * 4)
        ] as any,
        awbNumber: `AWB${Date.now()}`,
        notes: 'Packing dengan bubble wrap',
      },
      status: 'Dikemas',
      timeline: {
        orderReceived: new Date(),
        paymentConfirmed: new Date(Date.now() + 2 * 60000),
        packing: new Date(Date.now() + 5 * 60000),
      },
    };

    setTimeout(() => {
      setOrders((prev) => [newOrder, ...prev]);
      setIsSimulating(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Order Processing Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                Real-time automation by <span className="font-semibold text-indigo-600">ORCHES AI AGENCY</span>
              </p>
            </div>
            <button
              onClick={simulateNewOrder}
              disabled={isSimulating}
              className={`px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 flex items-center gap-2 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
                isSimulating ? 'animate-pulse' : 'hover:from-indigo-700 hover:to-purple-700'
              }`}
            >
              <Plus className="w-5 h-5" />
              {isSimulating ? 'Processing...' : 'Simulate New Order'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Orders"
            value={stats.totalOrders}
            icon={Package}
            trend={stats.trend}
            delay={0}
          />
          <StatsCard
            title="Processing"
            value={stats.processingOrders}
            icon={Clock}
            subtitle={`${stats.processingOrders} orders`}
            delay={100}
          />
          <StatsCard
            title="Completed"
            value={stats.completedOrders}
            icon={CheckCircle}
            subtitle={`${stats.successRate.toFixed(1)}% success rate`}
            delay={200}
          />
          <StatsCard
            title="Total Revenue"
            value={formatCurrency(stats.totalRevenue)}
            icon={DollarSign}
            delay={300}
          />
        </div>

        {/* Search & Filter Bar */}
        <SearchFilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />

        {/* Orders Table */}
        <OrderTable orders={filteredOrders} onViewDetail={setSelectedOrder} />

        {/* Empty State */}
        {filteredOrders.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl shadow-lg mt-6">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Tidak ada order ditemukan
            </h3>
            <p className="text-gray-500">
              Coba ubah filter atau kata kunci pencarian Anda
            </p>
          </div>
        )}
      </main>

      {/* Order Modal */}
      <OrderModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600">
            Powered by <span className="font-semibold text-indigo-600">N8N + Claude AI</span> •{' '}
            <span className="font-semibold">ORCHES AI AGENCY</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
