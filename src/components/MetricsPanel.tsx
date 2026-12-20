import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

export interface ComparisonDatum {
  name: string
  Baseline: number
  Optimised: number
  unit: string
}

interface MetricsPanelProps {
  title: string
  data: ComparisonDatum[]
}

export function MetricsPanel({ title, data }: MetricsPanelProps) {
  return (
    <div className="hud-panel flex h-full flex-col p-4">
      <span className="mb-3 font-mono-tech text-[10px] text-[#84909E]">{title}</span>
      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 12, left: -10, bottom: 0 }}>
            <CartesianGrid stroke="#25303D" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: '#84909E', fontSize: 10 }}
              axisLine={{ stroke: '#25303D' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#84909E', fontSize: 10 }}
              axisLine={{ stroke: '#25303D' }}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#10151D',
                border: '1px solid #25303D',
                color: '#F4F6F8',
                fontSize: '11px',
              }}
              formatter={(value, name, props) => {
                const unit = (props?.payload as ComparisonDatum | undefined)?.unit ?? ''
                return [`${Number(value).toLocaleString()} ${unit}`.trim(), String(name)]
              }}
            />
            <Legend wrapperStyle={{ fontSize: '11px', color: '#84909E' }} />
            <Bar dataKey="Baseline" fill="#84909E" radius={[2, 2, 0, 0]} />
            <Bar dataKey="Optimised" fill="#FF5A1F" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
