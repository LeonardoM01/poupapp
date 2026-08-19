import AccountItem from "../AccountItem";
import { IconWallet } from "../Icons";
import styles from './accounts.module.css';
import List from "../List";
import ListItem from "../ListItem";
import Button from "../Button";

const Accounts = () => {
  const accounts = [
    { name: 'MercadoPago', balance: 1500 },
    { name: '99Pay', balance: 5000 },
    { name: 'Inter', balance: 10000 },
  ];

  return (
    <div className={styles.accounts}>
        <List className={styles.list}>
            {accounts.map((account, index) => {
                return (
                    <ListItem key={index}>
                        <AccountItem account={account} />
                    </ListItem>
                )
            })}
        </List>

        <div className={styles.divider} /> 

        <div className={styles.actions}>
            <Button className={styles.button} onClick={() => {}}>
                <IconWallet /> Adicionar Transação
            </Button>
        </div>
    </div>

  );
};

export default Accounts;