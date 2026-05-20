import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Award, DollarSign, Percent, ShoppingBag } from 'lucide-react'
import { ChartTooltip } from '../components/charts/ChartTooltip'
import { ChartCard } from '../components/ui/ChartCard'
import { StatCard } from '../components/ui/StatCard'
import { CHART_COLORS, storeSalesTrend, webStores } from '../data/mockData'
import { formatCurrency, formatNumber, formatPercent } from '../utils/format'

export function WebStoreAnalytics() {
  const totalUnits = webStores.reduce((s, st) => s + st.unitsSold, 0)
  const totalRevenue = webStores.reduce((s, st) => s + st.revenue, 0)
  const avgConversion =
    webStores.reduce((s, st) => s + st.conversionRate, 0) / webStores.length
  const bestStore = [...webStores].sort((a, b) => b.revenue - a.revenue)[0]

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Units Sold"
          value={formatNumber(totalUnits)}
          change={9.6}
          icon={ShoppingBag}
          iconClassName="bg-violet-600"
        />
        <StatCard
          label="Store Revenue"
          value={formatCurrency(totalRevenue)}
          change={7.3}
          icon={DollarSign}
          iconClassName="bg-green-600"
        />
        <StatCard
          label="Conversion Rate"
          value={formatPercent(avgConversion)}
          change={1.8}
          icon={Percent}
          iconClassName="bg-amber-600"
        />
        <StatCard
          label="Top Store"
          value={bestStore.name}
          change={bestStore.conversionRate}
          icon={Award}
          iconClassName="bg-indigo-600"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Sales Chart" subtitle="Monthly units by store">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={storeSalesTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
              <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} tickLine={false} />
              <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Legend />
              <Area
                type="monotone"
                dataKey="Garden Store Pro"
                stackId="1"
                stroke={CHART_COLORS[0]}
                fill={CHART_COLORS[0]}
                fillOpacity={0.3}
              />
              <Area
                type="monotone"
                dataKey="Plant Boutique"
                stackId="1"
                stroke={CHART_COLORS[1]}
                fill={CHART_COLORS[1]}
                fillOpacity={0.3}
              />
              <Area
                type="monotone"
                dataKey="Green Living Shop"
                stackId="1"
                stroke={CHART_COLORS[2]}
                fill={CHART_COLORS[2]}
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Store Comparison" subtitle="Revenue by store">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={webStores}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
              <XAxis
                dataKey="name"
                stroke="#9ca3af"
                fontSize={10}
                tickLine={false}
                interval={0}
                angle={-20}
                textAnchor="end"
                height={70}
              />
              <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="revenue" name="Revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {webStores.slice(0, 3).map((store, i) => (
          <div
            key={store.name}
            className={`rounded-lg border bg-gray-800 p-4 ${
              i === 0 ? 'border-amber-600' : 'border-gray-700'
            }`}
          >
            {i === 0 && (
              <span className="text-xs font-medium text-amber-400">Best performing</span>
            )}
            <h4 className="mt-1 font-medium text-white">{store.name}</h4>
            <p className="mt-2 text-xl font-semibold text-white">
              {formatCurrency(store.revenue)}
            </p>
            <p className="mt-1 text-sm text-gray-400">
              {formatNumber(store.unitsSold)} units · {formatPercent(store.conversionRate)}{' '}
              conversion
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
