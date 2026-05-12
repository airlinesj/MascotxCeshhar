'use client';

import { Dashboard } from '@/components/Dashboard';
import { useAppStore } from '@/context/appStore';

export default function DashboardPage() {
  const { covertMode } = useAppStore();

  return <Dashboard covertMode={covertMode} />;
}
