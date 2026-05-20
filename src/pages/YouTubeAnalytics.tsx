import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { PlayCircle, TrendingUp, Users } from 'lucide-react'
import { ChartTooltip } from '../components/charts/ChartTooltip'
import { ChartCard } from '../components/ui/ChartCard'
import { StatCard } from '../components/ui/StatCard'
import { CHART_COLORS, youtubeChannels, youtubeMonthlyGrowth } from '../data/mockData'
import { formatCurrency, formatNumber } from '../utils/format'

export function YouTubeAnalytics() {
  const totalViews = youtubeChannels.reduce((s, c) => s + c.views, 0)
  const totalRevenue = youtubeChannels.reduce((s, c) => s + c.revenue, 0)
  const avgGrowth =
    youtubeChannels.reduce((s, c) => s + c.growth, 0) / youtubeChannels.length

  const channelChartData = youtubeChannels.map((c) => ({
    name: c.name.split(' ')[0],
    views: c.views / 1000,
    revenue: c.revenue,
  }))

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Channel Views"
          value={formatNumber(totalViews)}
          change={14.2}
          icon={PlayCircle}
          iconClassName="bg-red-600"
        />
        <StatCard
          label="YouTube Revenue"
          value={formatCurrency(totalRevenue)}
          change={11.8}
          icon={TrendingUp}
          iconClassName="bg-indigo-600"
        />
        <StatCard
          label="Avg. Monthly Growth"
          value={`${avgGrowth.toFixed(1)}%`}
          change={3.4}
          icon={Users}
          iconClassName="bg-cyan-600"
        />
      </div>

      <ChartCard title="Channel Performance" subtitle="Views (K) and revenue">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={channelChartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
            <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} />
            <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip content={<ChartTooltip />} />
            <Legend />
            <Bar dataKey="views" name="Views (K)" fill={CHART_COLORS[0]} radius={[4, 4, 0, 0]} />
            <Bar dataKey="revenue" name="Revenue ($)" fill={CHART_COLORS[1]} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Channel Comparison" subtitle="Revenue by channel">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={youtubeChannels} layout="vertical" margin={{ left: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" horizontal={false} />
              <XAxis type="number" stroke="#9ca3af" fontSize={12} tickLine={false} />
              <YAxis
                type="category"
                dataKey="name"
                stroke="#9ca3af"
                fontSize={11}
                tickLine={false}
                width={95}
              />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="revenue" name="Revenue" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Monthly Growth" subtitle="Views (thousands)">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={youtubeMonthlyGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
              <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} tickLine={false} />
              <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Legend />
              <Line
                type="monotone"
                dataKey="Garden Hub"
                stroke={CHART_COLORS[0]}
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="Garden Master"
                stroke={CHART_COLORS[1]}
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="Plant Paradise"
                stroke={CHART_COLORS[2]}
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-700 bg-gray-800">
        <div className="border-b border-gray-700 px-4 py-3">
          <h3 className="font-semibold text-white">Channel Metrics</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-700 text-gray-400">
                <th className="px-4 py-3 font-medium">Channel</th>
                <th className="px-4 py-3 font-medium">Views</th>
                <th className="px-4 py-3 font-medium">Revenue</th>
                <th className="px-4 py-3 font-medium">Subscribers</th>
                <th className="px-4 py-3 font-medium">Growth</th>
              </tr>
            </thead>
            <tbody>
              {youtubeChannels.map((channel) => (
                <tr key={channel.name} className="border-b border-gray-700/80">
                  <td className="px-4 py-3 font-medium text-white">{channel.name}</td>
                  <td className="px-4 py-3 text-gray-300">{formatNumber(channel.views)}</td>
                  <td className="px-4 py-3 text-green-400">
                    {formatCurrency(channel.revenue)}
                  </td>
                  <td className="px-4 py-3 text-gray-300">
                    {formatNumber(channel.subscribers)}
                  </td>
                  <td className="px-4 py-3 text-green-400">+{channel.growth}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
