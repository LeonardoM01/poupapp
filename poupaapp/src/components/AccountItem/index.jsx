import { IconBank } from "../Icons";
import styles from './accountitem.module.css';

const formatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
});

const AccountItem = ({ account }) => {
    return (
        <div className={styles.account}>
            <div>
                <p className={styles.bank}>
                    <IconBank />
                    <p>{account.name}</p>
                </p>
            </div>
            <div className={styles.details}>
                <p>Saldo</p>
                <p>{formatter.format(account.balance)}</p>
            </div>
        </div>
    );
};

export default AccountItem;