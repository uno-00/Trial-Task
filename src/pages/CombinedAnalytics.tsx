import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { GitMerge, Target, TrendingUp, Zap } from 'lucide-react'
import { ChartTooltip } from '../components/charts/ChartTooltip'
import { ChartCard } from '../components/ui/ChartCard'
import { StatCard } from '../components/ui/StatCard'
import {
  channelSalesContribution,
  conversionPerformance,
  revenueCorrelation,
} from '../data/mockData'
import { formatCurrency, formatNumber } from '../utils/format'

const BAR_COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b']

export function CombinedAnalytics() {
  const topChannel = channelSalesContribution[0]
  const totalCrossRevenue = channelSalesContribution.reduce((s, c) => s + c.revenue, 0)
  const totalSales = channelSalesContribution.reduce((s, c) => s + c.sales, 0)

  return (
    <div className="space-y-6">
      <p className="text-sm text-gray-400">
        See how YouTube channels connect to store sales and conversions.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Top Sales Driver"
          value={topChannel.channel}
          change={topChannel.share}
          icon={Target}
          iconClassName="bg-indigo-600"
        />
        <StatCard
          label="Cross-Channel Revenue"
          value={formatCurrency(totalCrossRevenue)}
          change={18.4}
          icon={TrendingUp}
          iconClassName="bg-green-600"
        />
        <StatCard
          label="Combined Funnel CVR"
          value="4.10%"
          change={5.2}
          icon={GitMerge}
          iconClassName="bg-cyan-600"
        />
        <StatCard
          label="Attributed Sales"
          value={formatNumber(totalSales)}
          change={12.1}
          icon={Zap}
          iconClassName="bg-amber-600"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Channel Sales" subtitle="Which channel drives most sales">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={channelSalesContribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
              <XAxis
                dataKey="channel"
                stroke="#9ca3af"
                fontSize={10}
                tickLine={false}
                interval={0}
                angle={-15}
                textAnchor="end"
                height={55}
              />
              <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="sales" name="Sales" radius={[4, 4, 0, 0]}>
                {channelSalesContribution.map((_, index) => (
                  <Cell key={index} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Revenue Correlation" subtitle="Views vs revenue">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis
                type="number"
                dataKey="views"
                name="Views"
                stroke="#9ca3af"
                fontSize={12}
                tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
              />
              <YAxis
                type="number"
                dataKey="revenue"
                name="Revenue"
                stroke="#9ca3af"
                fontSize={12}
                tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null
                  const d = payload[0].payload as (typeof revenueCorrelation)[0]
                  return (
                    <div className="rounded-md border border-gray-600 bg-gray-900 px-3 py-2 text-sm">
                      <p className="font-medium text-white">{d.channel}</p>
                      <p className="text-gray-400">
                        {formatNumber(d.views)} views · {formatCurrency(d.revenue)}
                      </p>
                    </div>
                  )
                }}
              />
              <Scatter name="Channels" data={revenueCorrelation} fill="#6366f1" />
            </ScatterChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Conversion by Source" subtitle="Conversion rate %">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={conversionPerformance} layout="vertical" margin={{ left: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" horizontal={false} />
            <XAxis type="number" stroke="#9ca3af" fontSize={12} domain={[0, 6]} unit="%" />
            <YAxis
              type="category"
              dataKey="source"
              stroke="#9ca3af"
              fontSize={12}
              tickLine={false}
              width={110}
            />
            <Tooltip content={<ChartTooltip />} />
            <Bar dataKey="conversion" name="Conversion %" fill="#10b981" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  )
}
