interface TooltipPayload {
  name: string
  value: number
  color: string
}

interface ChartTooltipProps {
  active?: boolean
  payload?: TooltipPayload[]
  label?: string
}

export function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-md border border-gray-600 bg-gray-900 px-3 py-2 text-sm shadow-lg">
      {label && <p className="mb-1 font-medium text-gray-300">{label}</p>}
      {payload.map((entry) => (
        <p key={entry.name} className="text-gray-200">
          {entry.name}: {entry.value.toLocaleString()}
        </p>
      ))}
    </div>
  )
}
