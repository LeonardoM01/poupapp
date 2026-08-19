import styles from './progressbar.module.css';

const ProgressBar = ({ percent }) => {
  return (
    <div className={styles.wrapper}>
      <div
        className={styles.progressFill}
        style={{ width: `${percent}%` }}
      />
        {percent}%
       
    </div>
  );
};

export default ProgressBar;