// local
import styles from './ActiveHoursChart.module.css';
import CustomTooltip from '../custom-tooltip/CustomTooltip';

// react
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell } from 'recharts';

const ActiveHoursChart = ({ data }) => {
    return (
        <div className={styles.chartWrapper}>
            <ResponsiveContainer width="100%" height={250}>
                <BarChart data={data} layout="vertical" margin={{ top: 10, right: 30, left: -20, bottom: 0 }} barSize={12}>
                    <XAxis type="number" hide domain={[0, 100]} />
                    <YAxis dataKey="day" type="category" stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip content={<CustomTooltip />} cursor={{fill: 'var(--color-surface-variant)', opacity: 0.4}} />
                    <Bar dataKey="activity" radius={[4, 4, 4, 4]} background={{ fill: 'var(--color-surface-variant)', radius: 4 }}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill="var(--color-primary-container)" />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
            <div className={styles.xAxisLabels}>
                <span>12AM</span>
                <span>6AM</span>
                <span>12PM</span>
                <span>6PM</span>
                <span>11PM</span>
            </div>
        </div>
    );
};

export default ActiveHoursChart;
