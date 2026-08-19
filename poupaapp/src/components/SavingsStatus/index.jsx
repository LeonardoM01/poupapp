import { IconSavings } from '../Icons';
import styles from './savingstatus.module.css';
import ProgressBar from '../ProgressBar';

const SavingsStatus = ({ percent }) => {
  return (
    <div className={styles.container}>
      <p className={styles.title}>
        <IconSavings /> Economizar
      </p>
      <ProgressBar percent={percent} />
    </div>
  );
};

export default SavingsStatus;