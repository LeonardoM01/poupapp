import styles from './transactionsitem.module.css'

const formatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
});

const TransactionItem = ({ item }) => {

    const detailsAdditionalClassName = item.value < 0 ? styles.expense : styles.income;

    return (
        <div className={styles.transaction}>
            <div className={[styles.details, detailsAdditionalClassName].join(' ')}>
                <p>{item.description}</p>
                <p>{formatter.format(item.value)}</p>
            </div>
            <div className={styles.date}>
                <span>{new Date(item.date).toLocaleDateString('pt-BR')}</span>
            </div>        
        </div>
    );
};

export default TransactionItem;