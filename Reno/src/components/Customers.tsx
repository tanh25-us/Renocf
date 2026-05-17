import { Award, Star, TrendingUp, Search, UserPlus } from 'lucide-react';
import { MOCK_CUSTOMERS } from '../constants';

export default function Customers() {
  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Kim Cương': return 'from-blue-600 to-indigo-600';
      case 'Vàng': return 'from-amber-400 to-amber-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-card p-6 col-span-1 md:col-span-1 flex flex-col justify-between">
          <div className="p-3 bg-reno-gold/10 text-reno-gold rounded-2xl w-fit">
            <Award size={24} />
          </div>
          <div className="mt-4">
            <p className="text-3xl font-serif font-bold">1,240</p>
            <p className="text-xs text-reno-dark-brown/50 uppercase font-bold tracking-widest">Hội viên mới tháng này</p>
          </div>
        </div>
        
        <div className="glass-card p-6 col-span-1 md:col-span-3 flex items-center justify-between bg-reno-green text-reno-cream overflow-hidden relative">
          <div className="relative z-10">
            <h3 className="text-2xl font-serif font-bold mb-2">Chiến dịch Loyalty tháng 5</h3>
            <p className="text-reno-cream/70 max-w-md italic">Tặng gấp đôi điểm thưởng cho khách hàng mua dòng sản phẩm Ô Long Đậm Reno tại các chi nhánh Reno Coffee.</p>
            <button className="mt-4 bg-white text-reno-green px-6 py-2 rounded-full font-bold text-sm shadow-xl">Xem chi tiết</button>
          </div>
          <Star className="absolute right-[-20px] top-[-20px] w-64 h-64 text-white/10 rotate-12" />
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-reno-brown/10 flex items-center justify-between">
          <h3 className="font-serif font-bold text-xl text-reno-dark-brown">Hội viên thân thiết</h3>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-reno-green/40" />
              <input 
                type="text" 
                placeholder="Tìm khách hàng..." 
                className="pl-10 pr-4 py-2 bg-reno-off-white border border-reno-brown/10 rounded-xl text-sm focus:outline-none"
              />
            </div>
            <button className="btn-primary flex items-center space-x-2 text-sm px-4">
              <UserPlus size={18} />
              <span>Thêm hội viên</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-reno-cream/50 text-[11px] uppercase tracking-[0.15em] font-bold text-reno-green/40">
                <th className="px-8 py-4">Khách hàng</th>
                <th className="px-8 py-4">Hạng thẻ</th>
                <th className="px-8 py-4">Điểm tích lũy</th>
                <th className="px-8 py-4">Tổng chi tiêu</th>
                <th className="px-8 py-4 text-right">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-reno-brown/5">
              {MOCK_CUSTOMERS.map((customer) => (
                <tr key={customer.id} className="hover:bg-reno-cream/30 transition-colors">
                  <td className="px-8 py-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-full bg-reno-cream border border-reno-brown/10 flex items-center justify-center font-bold text-reno-green">
                        {customer.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold">{customer.name}</p>
                        <p className="text-xs text-reno-dark-brown/50">{customer.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <div className={`inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-bold text-white bg-gradient-to-r ${getTierColor(customer.tier)} shadow-sm uppercase tracking-widest`}>
                      {customer.tier}
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <div className="flex items-center space-x-2">
                       <TrendingUp size={14} className="text-reno-gold" />
                       <span className="font-bold">{customer.points.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="px-8 py-4 font-medium italic">
                    {customer.totalSpent.toLocaleString()}đ
                  </td>
                  <td className="px-8 py-4 text-right">
                    <button className="text-reno-green hover:underline text-sm font-semibold">Chi tiết</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
