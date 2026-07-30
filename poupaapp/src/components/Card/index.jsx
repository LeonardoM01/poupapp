import styles from './card.module.css';

const Card = ({ children }) => {
  return (
    <div className={styles.card}>
      {children}
    </div>
  );
};

const CardHeader = ({ children }) => {
  return (
    <div className={styles.cardHeader}>
      {children}
    </div>
  );
};

const CardBody = ({ children }) => {
  return (
    <div className={styles.cardBody}>
      {children}
    </div>
  );
};

Card.Header = CardHeader;
Card.Body = CardBody;

export { CardHeader, CardBody };
export default Card;
