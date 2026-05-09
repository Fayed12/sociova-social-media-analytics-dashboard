// recharts
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['var(--color-primary-container)', 'var(--color-tertiary-container)', 'var(--color-secondary-container)'];

const PlatformDonutChart = ({ data }) => {
    return (
        <ResponsiveContainer width="100%" height={250}>
            <PieChart>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="percentage"
                    stroke="none"
                >
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip contentStyle={{backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-surface-variant)', borderRadius: 'var(--radius-sm)'}} itemStyle={{color: 'var(--color-on-surface)'}} />
            </PieChart>
        </ResponsiveContainer>
    );
};

export default PlatformDonutChart;
