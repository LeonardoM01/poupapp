import { IconSavings } from '../Icons';
import Typography from '../Typography';
import styles from './savingstatus.module.css';

const SavingsStatus = ({ percent }) => {
  return (
    <div className={styles.container}>
      <p className={styles.title}>
        <IconSavings /> Economizar
      </p>
    </div>
  );
};

export default SavingsStatus;