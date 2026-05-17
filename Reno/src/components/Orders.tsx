import { Clock, CheckCircle2, XCircle, Search, Calendar } from 'lucide-react';
import { MOCK_ORDERS } from '../constants';

export default function Orders() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-50 border-green-100';
      case 'pending': return 'text-orange-600 bg-orange-50 border-orange-100';
      default: return 'text-red-600 bg-red-50 border-red-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 size={14} />;
      case 'pending': return <Clock size={14} />;
      default: return <XCircle size={14} />;
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 bg-orange-50/30">
          <div className="flex items-center justify-between mb-2">
            <Clock className="text-orange-600" />
            <span className="text-2xl font-bold">12</span>
          </div>
          <p className="text-sm font-medium text-orange-800">Đang chờ xử lý</p>
        </div>
        <div className="glass-card p-6 bg-green-50/30">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle2 className="text-green-600" />
            <span className="text-2xl font-bold">45</span>
          </div>
          <p className="text-sm font-medium text-green-800">Đã hoàn thành</p>
        </div>
        <div className="glass-card p-6 bg-blue-50/30">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="text-blue-600" />
            <span className="text-2xl font-bold">57</span>
          </div>
          <p className="text-sm font-medium text-blue-800">Tổng đơn hôm nay</p>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-reno-brown/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="font-serif font-bold text-xl">Đơn hàng mới nhất</h3>
          <div className="flex items-center space-x-3">
             <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-reno-green/40" />
              <input 
                type="text" 
                placeholder="Tìm mã đơn, khách hàng..." 
                className="pl-10 pr-4 py-2 bg-reno-off-white border border-reno-brown/10 rounded-xl text-sm focus:outline-none"
              />
            </div>
            <button className="btn-outline border-none bg-reno-cream text-reno-green px-4 py-2 text-sm flex items-center space-x-2">
              <Calendar size={18} />
              <span>Hôm nay</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-reno-cream/50 text-[11px] uppercase tracking-[0.15em] font-bold text-reno-green/40">
                <th className="px-8 py-4">Mã đơn</th>
                <th className="px-8 py-4">Khách hàng</th>
                <th className="px-8 py-4">Chi nhánh</th>
                <th className="px-8 py-4">Tổng tiền</th>
                <th className="px-8 py-4">Trạng thái</th>
                <th className="px-8 py-4">Thời gian</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-reno-brown/5">
              {MOCK_ORDERS.map((order) => (
                <tr key={order.id} className="hover:bg-reno-cream/30 transition-colors">
                  <td className="px-8 py-4 font-mono font-bold text-reno-green">#{order.id}</td>
                  <td className="px-8 py-4 font-medium">{order.customerName}</td>
                  <td className="px-8 py-4 text-sm">Cửa hàng #{order.branchId}</td>
                  <td className="px-8 py-4 font-bold">{order.total.toLocaleString()}đ</td>
                  <td className="px-8 py-4">
                    <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      <span className="uppercase">{order.status === 'completed' ? 'Hoàn thành' : 'Chờ xử lý'}</span>
                    </span>
                  </td>
                  <td className="px-8 py-4 text-xs text-reno-dark-brown/60 italic">
                    {new Date(order.timestamp).toLocaleTimeString('vi-VN', {hour: '2-digit', minute:'2-digit'})}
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
