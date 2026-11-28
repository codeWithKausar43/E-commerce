// src/app/admin/layout.tsx — Admin Layout with sidebar
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';

export const metadata = { title: { template: '%s | Admin — Veda Wellness', default: 'Admin Dashboard' } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session || !['SUPER_ADMIN', 'ADMIN'].includes((session.user as any).role)) {
    redirect('/login?callbackUrl=/admin');
  }

  return (
    <div className="min-h-screen flex" style={{ background: 'linear-gradient(180deg, #050f05 0%, #0a1a0a 100%)' }}>
      <AdminSidebar user={session.user} role={(session.user as any).role} />
      <main className="flex-1 lg:ml-64 min-h-screen">
        <div className="p-4 md:p-6 lg:p-8 max-w-[1400px]">
          {children}
        </div>
      </main>
    </div>
  );
}
