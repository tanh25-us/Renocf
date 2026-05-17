import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { TrendingUp, Users, ShoppingBag, Store } from 'lucide-react';
import { motion } from 'motion/react';
import { MOCK_BRANCHES } from '../constants';

const data = [
  { name: 'Thứ 2', revenue: 45000000 },
  { name: 'Thứ 3', revenue: 52000000 },
  { name: 'Thứ 4', revenue: 48000000 },
  { name: 'Thứ 5', revenue: 61000000 },
  { name: 'Thứ 6', revenue: 75000000 },
  { name: 'Thứ 7', revenue: 98000000 },
  { name: 'Chủ nhật', revenue: 110000000 },
];

export default function Dashboard({ showFullStats = false }: { showFullStats?: boolean }) {
  const totalRevenue = MOCK_BRANCHES.reduce((acc, curr) => acc + curr.revenue, 0);
  const totalEmployees = MOCK_BRANCHES.reduce((acc, curr) => acc + curr.employees, 0);

  const stats = [
    { label: 'Tổng doanh thu', value: `${totalRevenue.toLocaleString()}đ`, icon: TrendingUp, color: 'text-reno-green', bg: 'bg-reno-green/10' },
    { label: 'Số chi nhánh', value: MOCK_BRANCHES.length, icon: Store, color: 'text-reno-dark-green', bg: 'bg-reno-dark-green/10' },
    { label: 'Tổng nhân viên', value: totalEmployees, icon: Users, color: 'text-reno-gold', bg: 'bg-reno-gold/10' },
    { label: 'Đơn hàng mới', value: 124, icon: ShoppingBag, color: 'text-blue-600', bg: 'bg-blue-100' },
  ];

  return (
    <div className="space-y-8">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-6 flex items-center space-x-4">
            <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-reno-dark-brown/60 uppercase tracking-wider">{stat.label}</p>
              <p className="text-2xl font-serif font-bold text-reno-dark-brown">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 glass-card p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-serif font-bold">Biểu đồ doanh thu tuần</h3>
              <p className="text-sm text-reno-dark-brown/60">Cập nhật lúc 11:30 hôm nay</p>
            </div>
            <select className="bg-reno-cream/50 border border-reno-brown/10 rounded-lg px-3 py-1.5 text-sm focus:ring-reno-green/20 outline-none">
              <option>Tuần này</option>
              <option>Tuần trước</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00704A" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00704A" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E3E0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#3B2F2F', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#3B2F2F', fontSize: 12}} tickFormatter={(val) => `${val/1000000}M`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                  formatter={(value: number) => [`${value.toLocaleString()}đ`, 'Doanh thu']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#00704A" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Branch Share */}
        <div className="glass-card p-8">
          <h3 className="text-xl font-serif font-bold mb-6">Doanh thu theo chi nhánh</h3>
          <div className="space-y-6">
            {MOCK_BRANCHES.sort((a, b) => b.revenue - a.revenue).map((branch, i) => (
              <div key={branch.id} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{branch.name}</span>
                  <span className="text-reno-green font-bold">{Math.round((branch.revenue / totalRevenue) * 100)}%</span>
                </div>
                <div className="w-full h-2 bg-reno-cream rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(branch.revenue / totalRevenue) * 100}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full bg-reno-green"
                  />
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 btn-outline py-2 text-sm">Xem chi tiết báo cáo</button>
        </div>
      </div>
    </div>
  );
}
