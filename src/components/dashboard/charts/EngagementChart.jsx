// local
import CustomTooltip from '../custom-tooltip/CustomTooltip';

// recharts
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';

const EngagementChart = ({ data }) => {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                    <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <Tooltip 
                    content={<CustomTooltip />} 
                    cursor={{ stroke: 'var(--color-outline-variant)', strokeWidth: 1, strokeDasharray: '3 3' }} 
                />
                <Area 
                    type="monotone" 
                    dataKey="engagement" 
                    stroke="var(--color-primary)" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorEngagement)" 
                    activeDot={{ r: 6, fill: 'var(--color-primary)', stroke: 'var(--color-background)', strokeWidth: 2 }}
                />
            </AreaChart>
        </ResponsiveContainer>
    );
};

export default EngagementChart;
