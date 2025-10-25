# Order Processing Dashboard

Interactive dashboard untuk demo automation system yang memproses order dari marketplace (Shopee/Tokopedia) ke Excel menggunakan N8N + Claude AI.

## 🚀 Tech Stack

- **React 18** dengan **TypeScript**
- **Vite** untuk build tool
- **TailwindCSS** untuk styling
- **Lucide React** untuk icons

## ✨ Features

### 1. Dashboard Utama
- 4 Stats Cards dengan animasi real-time
- Total Orders dengan trend indicator
- Processing Orders count
- Completed Orders dengan success rate
- Total Revenue dalam format Rupiah

### 2. Interactive Table
- Kolom lengkap: Order ID, Date & Time, Customer, Product, Payment, Status
- Status badges dengan color coding (Dikemas/Dikirim/Selesai)
- Action button untuk detail order
- Smooth animations saat load

### 3. Search & Filter
- Search box untuk mencari customer name, order ID, atau product
- Status filter dropdown
- Export button (UI only)

### 4. Detailed Order Modal
- Customer Information lengkap dengan alamat
- Product Details (nama, SKU, variant, qty, price)
- Payment Breakdown (subtotal, shipping, discount, total)
- Shipping Info (courier, resi, notes)
- Visual Order Timeline dengan progress indicator

### 5. Simulate New Order
- Button untuk generate order baru secara real-time
- Order baru muncul di top table dengan animation
- Stats auto-update

## 🎨 Design Highlights

- Modern gradient theme: indigo-purple
- Smooth animations untuk semua interactions
- Card hover effects yang subtle
- Staggered fade-in animations untuk table rows
- Modal slide-in animation
- Responsive design (mobile-friendly)
- Professional look untuk presentasi client

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔧 Development

Project ini menggunakan:
- TypeScript untuk type safety
- TailwindCSS v4 dengan custom animations
- Reusable components architecture
- Mock data dengan format Indonesia

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── StatsCard.tsx
│   ├── OrderTable.tsx
│   ├── OrderModal.tsx
│   └── SearchFilterBar.tsx
├── types/              # TypeScript type definitions
│   └── order.ts
├── data/               # Mock data
│   └── mockOrders.ts
├── utils/              # Utility functions
│   └── formatters.ts   # Currency & date formatters
├── App.tsx             # Main application
└── main.tsx            # Entry point
```

## 🎯 Use Case

Dashboard ini dibuat untuk showcase **ORCHES AI AGENCY** - automation agency yang membuat workflow N8N untuk UMKM Indonesia. Target client adalah seller marketplace yang membutuhkan automation untuk order processing.

Dashboard menampilkan visual proof bahwa system bisa handle real-time order processing dengan smart formatting dan data visualization yang professional.

## 🎬 Demo Ready

Project ini sudah siap untuk:
- Screen recording sebagai B-roll demo
- Live presentation ke client
- Video marketing materials
- Portfolio showcase

---

Built with ❤️ by **ORCHES AI AGENCY**
Powered by **N8N + Claude AI**
