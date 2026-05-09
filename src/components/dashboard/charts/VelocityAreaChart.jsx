// local
import CustomTooltip from '../custom-tooltip/CustomTooltip';

// recharts
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';

const VelocityAreaChart = ({ data, activeMetric }) => {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                <defs>
                    <linearGradient id="colorVelocity" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-primary-container)" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="var(--color-primary-container)" stopOpacity={0.1}/>
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-surface-variant)" opacity={0.3} />
                <XAxis dataKey="time" stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => val >= 1000 ? `${(val/1000).toFixed(1)}k` : val} />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'var(--color-outline-variant)', strokeWidth: 1, strokeDasharray: '3 3' }} />
                <Area 
                    type="monotone" 
                    dataKey={activeMetric} 
                    stroke="var(--color-primary-container)" 
                    strokeWidth={4}
                    fillOpacity={1} 
                    fill="url(#colorVelocity)" 
                    activeDot={{ r: 8, fill: 'var(--color-primary-container)', stroke: 'var(--color-background)', strokeWidth: 2 }}
                />
            </AreaChart>
        </ResponsiveContainer>
    );
};

export default VelocityAreaChart;
