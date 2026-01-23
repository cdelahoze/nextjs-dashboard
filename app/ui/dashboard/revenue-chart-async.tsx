import { fetchRevenue } from '@/app/lib/data';
import RevenueChart from '@/app/ui/dashboard/revenue-chart';

export default async function RevenueChartAsync() {
  const revenue = await fetchRevenue();
  return <RevenueChart revenue={revenue} />;
}
