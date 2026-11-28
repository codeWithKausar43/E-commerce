import { prisma } from '@/lib/prisma';
import SettingsManager from './SettingsManager';

export const metadata = { title: 'Settings' };

export default async function AdminSettingsPage() {
  const settings = await prisma.siteSetting.findMany();
  const settingsObj = settings.reduce((acc: any, curr) => {
    acc[curr.key] = curr.value;
    return acc;
  }, {});

  return <SettingsManager initialSettings={settingsObj} />;
}
