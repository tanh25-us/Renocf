import { Plus, Search, Filter, Edit2, Trash2 } from 'lucide-react';
import { MOCK_MENU } from '../constants';

export default function MenuManagement() {
  const categories = ['Tất cả', 'Trà Ô Long', 'Cà phê', 'Đặc sản', 'Bánh ngọt'];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
          {categories.map((cat, i) => (
            <button 
              key={cat} 
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                i === 0 ? 'bg-reno-green text-reno-cream shadow-md' : 'bg-white border border-reno-brown/10 hover:border-reno-green/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <button className="btn-primary flex items-center space-x-2 self-start md:self-auto">
          <Plus size={20} />
          <span>Thêm món mới</span>
        </button>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-reno-brown/10 flex items-center justify-between">
          <h3 className="font-serif font-bold text-xl">Danh sách món</h3>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-reno-green/40" />
              <input 
                type="text" 
                placeholder="Tìm món ăn..." 
                className="pl-10 pr-4 py-2 bg-reno-off-white border border-reno-brown/10 rounded-xl text-sm w-64 focus:ring-2 focus:ring-reno-green/20 focus:outline-none"
              />
            </div>
            <button className="p-2 border border-reno-brown/10 rounded-xl hover:bg-reno-cream transition-colors text-reno-green">
              <Filter size={20} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-reno-cream/50 text-[11px] uppercase tracking-[0.15em] font-bold text-reno-green/40">
                <th className="px-8 py-4">Món</th>
                <th className="px-8 py-4">Danh mục</th>
                <th className="px-8 py-4">Giá bán</th>
                <th className="px-8 py-4">Trạng thái</th>
                <th className="px-8 py-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-reno-brown/5">
              {MOCK_MENU.map((item) => (
                <tr key={item.id} className="hover:bg-reno-cream/30 transition-colors group">
                  <td className="px-8 py-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-xl bg-reno-green/5 flex items-center justify-center text-reno-green font-serif font-bold text-lg border border-reno-green/10">
                        {item.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold">{item.name}</p>
                        <p className="text-xs text-reno-dark-brown/50 truncate max-w-[200px]">{item.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <span className="text-sm px-3 py-1 bg-reno-gold/10 text-reno-gold rounded-full font-medium">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-8 py-4 font-bold">
                    {item.price.toLocaleString()}đ
                  </td>
                  <td className="px-8 py-4">
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full" />
                      <span className="text-sm font-medium">Đang bán</span>
                    </div>
                  </td>
                  <td className="px-8 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors">
                        <Edit2 size={18} />
                      </button>
                      <button className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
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
