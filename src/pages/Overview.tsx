import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { DollarSign, Eye, Percent, ShoppingCart } from 'lucide-react'
import { ChartTooltip } from '../components/charts/ChartTooltip'
import { ChartCard } from '../components/ui/ChartCard'
import { StatCard } from '../components/ui/StatCard'
import { monthlyTrends, overviewStats } from '../data/mockData'
import { formatCurrency, formatNumber, formatPercent } from '../utils/format'

export function Overview() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Views"
          value={formatNumber(overviewStats.totalViews)}
          change={12.4}
          icon={Eye}
          iconClassName="bg-blue-600"
        />
        <StatCard
          label="Total Revenue"
          value={formatCurrency(overviewStats.totalRevenue)}
          change={8.7}
          icon={DollarSign}
          iconClassName="bg-green-600"
        />
        <StatCard
          label="Units Sold"
          value={formatNumber(overviewStats.unitsSold)}
          change={15.2}
          icon={ShoppingCart}
          iconClassName="bg-violet-600"
        />
        <StatCard
          label="Conversion Rate"
          value={formatPercent(overviewStats.conversionRate)}
          change={2.1}
          icon={Percent}
          iconClassName="bg-amber-600"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Revenue Growth" subtitle="Monthly revenue">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
              <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} tickLine={false} />
              <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Area
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#6366f1"
                fill="#6366f1"
                fillOpacity={0.2}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Views Trend" subtitle="Monthly views">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
              <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} tickLine={false} />
              <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Line
                type="monotone"
                dataKey="views"
                name="Views"
                stroke="#06b6d4"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Sales Performance" subtitle="Units sold per month">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthlyTrends}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
            <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} tickLine={false} />
            <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip content={<ChartTooltip />} />
            <Bar dataKey="sales" name="Units Sold" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  )
}
