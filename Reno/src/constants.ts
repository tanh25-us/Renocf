import { Branch, Customer, MenuItem, Order } from "./lib/utils";

export const MOCK_BRANCHES: Branch[] = [
  { id: '1', name: 'Reno Coffee - Phạm Ngọc Thạch', address: '65 Phạm Ngọc Thạch, Quận 3, TP.HCM', employees: 12, revenue: 125000000, status: 'active' },
  { id: '2', name: 'Reno Coffee - Lý Tự Trọng', address: '26 Lý Tự Trọng, Quận 1, TP.HCM', employees: 15, revenue: 180000000, status: 'active' },
  { id: '3', name: 'Reno Coffee - Xuân Thủy', address: '24 Xuân Thủy, Cầu Giấy, Hà Nội', employees: 10, revenue: 95000000, status: 'active' },
  { id: '4', name: 'Reno Coffee - Hội An', address: '12 Trần Phú, Minh An, Hội An', employees: 8, revenue: 72000000, status: 'active' },
];

export const MOCK_MENU: MenuItem[] = [
  { id: 'm1', name: 'Ô Long Đậm Reno', price: 55000, category: 'Trà Ô Long', description: 'Trà Ô Long đặc sản Bảo Lộc pha chế theo công thức độc quyền Reno.' },
  { id: 'm2', name: 'Khói Reno', price: 65000, category: 'Đặc sản', description: 'Hương vị trà kết hợp cùng lớp kem sữa béo ngậy và chút vị khói đặc trưng.' },
  { id: 'm3', name: 'Bạc Xỉu Sương Mù', price: 45000, category: 'Cà phê', description: 'Cà phê thơm nồng kết hợp sữa đặc và lớp bọt mịn.' },
  { id: 'm4', name: 'Ô Long Sữa Reno', price: 50000, category: 'Trà Ô Long', description: 'Sự kết hợp hoàn hảo giữa trà Ô Long và sữa tươi đậm đà.' },
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 'c1', name: 'Nguyễn Văn A', email: 'vana@gmail.com', points: 1500, tier: 'Vàng', totalSpent: 15000000 },
  { id: 'c2', name: 'Trần Thị B', email: 'thib@gmail.com', points: 4500, tier: 'Kim Cương', totalSpent: 45000000 },
  { id: 'c3', name: 'Lê Văn C', email: 'vanc@gmail.com', points: 500, tier: 'Bạc', totalSpent: 5000000 },
];

export const MOCK_ORDERS: Order[] = [
  { id: 'o1', customerName: 'Nguyễn Văn A', branchId: '1', items: [{ name: 'Ô Long Đậm Reno', quantity: 2, price: 55000 }], total: 110000, status: 'completed', timestamp: '2024-05-16T10:30:00Z' },
  { id: 'o2', customerName: 'Trần Thị B', branchId: '2', items: [{ name: 'Khói Reno', quantity: 1, price: 65000 }], total: 65000, status: 'completed', timestamp: '2024-05-16T11:45:00Z' },
  { id: 'o3', customerName: 'Lê Văn C', branchId: '1', items: [{ name: 'Bạc Xỉu Sương Mù', quantity: 3, price: 45000 }], total: 135000, status: 'pending', timestamp: '2024-05-17T08:15:00Z' },
];
