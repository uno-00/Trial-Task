export const overviewStats = {
  totalViews: 4_280_000,
  totalRevenue: 89_420,
  unitsSold: 12_847,
  conversionRate: 3.24,
}

export const monthlyTrends = [
  { month: 'Jan', revenue: 6200, views: 280000, sales: 820 },
  { month: 'Feb', revenue: 7100, views: 310000, sales: 940 },
  { month: 'Mar', revenue: 6800, views: 295000, sales: 890 },
  { month: 'Apr', revenue: 8200, views: 340000, sales: 1050 },
  { month: 'May', revenue: 9100, views: 380000, sales: 1180 },
  { month: 'Jun', revenue: 9800, views: 410000, sales: 1290 },
  { month: 'Jul', revenue: 10200, views: 430000, sales: 1340 },
  { month: 'Aug', revenue: 10800, views: 450000, sales: 1420 },
  { month: 'Sep', revenue: 11200, views: 470000, sales: 1480 },
  { month: 'Oct', revenue: 11800, views: 490000, sales: 1560 },
  { month: 'Nov', revenue: 12400, views: 510000, sales: 1640 },
  { month: 'Dec', revenue: 13200, views: 540000, sales: 1750 },
]

export const youtubeChannels = [
  { name: 'Garden Hub', views: 1_200_000, revenue: 12_000, growth: 18.2, subscribers: 245000 },
  { name: 'Garden Master', views: 980_000, revenue: 14_000, growth: 22.5, subscribers: 198000 },
  { name: 'Plant Paradise', views: 750_000, revenue: 9_200, growth: 12.8, subscribers: 156000 },
  { name: 'Green Thumb TV', views: 620_000, revenue: 7_800, growth: 9.4, subscribers: 124000 },
  { name: 'Urban Jungle', views: 480_000, revenue: 5_600, growth: 15.1, subscribers: 98000 },
]

export const youtubeMonthlyGrowth = [
  { month: 'Jan', 'Garden Hub': 820, 'Garden Master': 950, 'Plant Paradise': 680 },
  { month: 'Feb', 'Garden Hub': 880, 'Garden Master': 1020, 'Plant Paradise': 720 },
  { month: 'Mar', 'Garden Hub': 910, 'Garden Master': 1080, 'Plant Paradise': 750 },
  { month: 'Apr', 'Garden Hub': 980, 'Garden Master': 1150, 'Plant Paradise': 810 },
  { month: 'May', 'Garden Hub': 1050, 'Garden Master': 1220, 'Plant Paradise': 870 },
  { month: 'Jun', 'Garden Hub': 1120, 'Garden Master': 1300, 'Plant Paradise': 920 },
]

export const webStores = [
  { name: 'Garden Store Pro', unitsSold: 4200, revenue: 38400, conversionRate: 4.2 },
  { name: 'Plant Boutique', unitsSold: 3100, revenue: 28600, conversionRate: 3.8 },
  { name: 'Green Living Shop', unitsSold: 2800, revenue: 24200, conversionRate: 3.1 },
  { name: 'Urban Garden Co', unitsSold: 1950, revenue: 17800, conversionRate: 2.9 },
  { name: 'Seed & Soil', unitsSold: 797, revenue: 6420, conversionRate: 2.4 },
]

export const storeSalesTrend = [
  { month: 'Jan', 'Garden Store Pro': 2800, 'Plant Boutique': 2100, 'Green Living Shop': 1900 },
  { month: 'Feb', 'Garden Store Pro': 2950, 'Plant Boutique': 2200, 'Green Living Shop': 2000 },
  { month: 'Mar', 'Garden Store Pro': 3100, 'Plant Boutique': 2350, 'Green Living Shop': 2150 },
  { month: 'Apr', 'Garden Store Pro': 3300, 'Plant Boutique': 2500, 'Green Living Shop': 2280 },
  { month: 'May', 'Garden Store Pro': 3500, 'Plant Boutique': 2680, 'Green Living Shop': 2400 },
  { month: 'Jun', 'Garden Store Pro': 3700, 'Plant Boutique': 2850, 'Green Living Shop': 2550 },
]

export const channelSalesContribution = [
  { channel: 'Garden Master', sales: 3420, revenue: 48200, share: 28 },
  { channel: 'Garden Hub', sales: 2980, revenue: 42100, share: 24 },
  { channel: 'Plant Paradise', sales: 2140, revenue: 31800, share: 18 },
  { channel: 'Green Thumb TV', sales: 1820, revenue: 24600, share: 15 },
  { channel: 'Urban Jungle', sales: 1487, revenue: 19720, share: 12 },
]

export const revenueCorrelation = [
  { views: 480000, revenue: 5600, channel: 'Urban Jungle' },
  { views: 620000, revenue: 7800, channel: 'Green Thumb TV' },
  { views: 750000, revenue: 9200, channel: 'Plant Paradise' },
  { views: 980000, revenue: 14000, channel: 'Garden Master' },
  { views: 1200000, revenue: 12000, channel: 'Garden Hub' },
]

export const conversionPerformance = [
  { source: 'YouTube', conversion: 3.8, sessions: 125000 },
  { source: 'Web Store', conversion: 3.4, sessions: 98000 },
  { source: 'Combined Funnel', conversion: 4.1, sessions: 87000 },
  { source: 'Email', conversion: 5.2, sessions: 42000 },
  { source: 'Social', conversion: 2.6, sessions: 68000 },
]

export const CHART_COLORS = ['#818cf8', '#a78bfa', '#22d3ee', '#34d399', '#fbbf24']

export const sparklineTrends = {
  views: [280, 310, 295, 340, 380, 410, 430, 450, 470, 490, 510, 540],
  revenue: [62, 71, 68, 82, 91, 98, 102, 108, 112, 118, 124, 132],
  sales: [82, 94, 89, 105, 118, 129, 134, 142, 148, 156, 164, 175],
  conversion: [2.8, 2.9, 3.0, 3.1, 3.0, 3.2, 3.15, 3.2, 3.22, 3.24, 3.2, 3.24],
}
