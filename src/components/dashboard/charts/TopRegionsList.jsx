// local
import styles from './TopRegionsList.module.css';

const TopRegionsList = ({ data }) => {
    return (
        <div className={styles.regionsList}>
            {data?.map((region) => (
                <div key={region.id} className={styles.regionItem}>
                    <div className={styles.regionHeader}>
                        <span className={styles.regionName}>{region?.country}</span>
                        <span className={styles.regionValue}>{region?.percentage}%</span>
                    </div>
                    <div className={styles.progressBarWrapper}>
                        <div
                            className={styles.progressBarFill}
                            style={{ width: `${region?.percentage}%` }}
                        ></div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TopRegionsList;
