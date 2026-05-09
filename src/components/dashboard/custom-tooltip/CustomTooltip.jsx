// local
import styles from './CustomTooltip.module.css';

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className={styles.customTooltip}>
                <p className={styles.tooltipLabel}>{`${label}`}</p>
                <p className={styles.tooltipData}>{`Engagement: ${payload[0].value}`}</p>
            </div>
        );
    }
    return null;
};

export default CustomTooltip;
