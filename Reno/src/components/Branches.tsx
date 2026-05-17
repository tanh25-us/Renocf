import { Plus, MoreVertical, MapPin, Users, TrendingUp } from 'lucide-react';
import { MOCK_BRANCHES } from '../constants';
import { motion } from 'motion/react';

export default function Branches() {
  return (
    <div className="space-y-8 uppercase tracking-normal">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-reno-green/60 italic">Hệ thống hiện có {MOCK_BRANCHES.length} chi nhánh đang hoạt động</p>
        <button className="btn-primary flex items-center space-x-2">
          <Plus size={20} />
          <span>Thêm chi nhánh</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_BRANCHES.map((branch, i) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            key={branch.id} 
            className="glass-card overflow-hidden group hover:border-reno-green/30 transition-all duration-300"
          >
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div className="space-y-1">
                  <span className="px-3 py-1 bg-reno-green/10 text-reno-green text-[10px] font-bold rounded-full uppercase tracking-widest">Đang hoạt động</span>
                  <h3 className="text-2xl font-serif font-bold group-hover:text-reno-green transition-colors">{branch.name}</h3>
                </div>
                <button className="p-2 hover:bg-reno-cream rounded-full transition-colors">
                  <MoreVertical size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center text-sm text-reno-dark-brown/70">
                  <MapPin size={18} className="mr-3 text-reno-green" />
                  {branch.address}
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-reno-brown/5">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-reno-gold/10 text-reno-gold rounded-lg">
                      <Users size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-reno-dark-brown/50">Nhân viên</p>
                      <p className="font-bold">{branch.employees}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-reno-green/10 text-reno-green rounded-lg">
                      <TrendingUp size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-reno-dark-brown/50">Doanh thu tháng</p>
                      <p className="font-bold">{branch.revenue.toLocaleString()}đ</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-reno-cream/50 px-8 py-4 flex items-center justify-between border-t border-reno-brown/5">
              <span className="text-xs italic text-reno-green/60">Cập nhật lần cuối: 2 giờ trước</span>
              <button className="text-reno-green font-semibold text-sm hover:underline">Quản lý chi tiết</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
