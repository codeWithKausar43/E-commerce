import { prisma } from '@/lib/prisma';
import DeliveryManager from './DeliveryManager';

export const metadata = { title: 'Delivery Charges' };

export default async function AdminDeliveryPage() {
  const charges = await prisma.deliveryCharge.findMany();
  return <DeliveryManager initialCharges={charges} />;
}
