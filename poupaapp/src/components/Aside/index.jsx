import styles from './aside.module.css';
import logo from '../../assets/Logo.svg';

const Aside = ({ children }) => {
  return (
    <aside className={styles.aside}>
        <img src={logo} alt="Logo" />
        <footer className={styles.footer}>
            Desenvolvido por Leonardo. Projeto fictício sem fins comerciais.
        </footer>
    </aside>
  );
}

export default Aside;