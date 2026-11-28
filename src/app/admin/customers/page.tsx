import { prisma } from '@/lib/prisma';
import { formatDate } from '@/lib/utils';
import { Users, Mail, Phone, ShoppingBag } from 'lucide-react';

export const metadata = { title: 'Customers' };

export default async function AdminCustomersPage() {
  const customers = await prisma.user.findMany({
    where: { role: 'CUSTOMER' },
    include: {
      _count: { select: { orders: true } },
      orders: { select: { total: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Customer Management</h1>
        <p className="text-g-50/60 text-sm mt-1">{customers.length} registered customers</p>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.06]">
              {['Customer', 'Phone', 'Orders', 'Total Spent', 'Joined Date', 'Status'].map((h) => (
                <th key={h} className="text-left text-xs font-semibold text-g-50/50 uppercase px-4 py-3">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {customers.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-10 text-g-50/50 text-sm">
                  No customers found
                </td>
              </tr>
            ) : (
              customers.map((c) => {
                const totalSpent = c.orders.reduce((acc, curr) => acc + curr.total, 0);
                return (
                  <tr key={c.id} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent-glow text-xs">
                          {c.name?.[0] || 'U'}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{c.name || 'Anonymous'}</p>
                          <p className="text-xs text-g-50/40">{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-g-50/70">{c.phone || '—'}</td>
                    <td className="px-4 py-3 text-xs text-g-50/70">{c._count.orders} orders</td>
                    <td className="px-4 py-3 text-sm font-semibold text-white">₹{totalSpent.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3 text-xs text-g-50/60">{formatDate(c.createdAt)}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${c.isActive ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
                        {c.isActive ? 'Active' : 'Blocked'}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
