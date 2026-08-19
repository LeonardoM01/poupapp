import styles from './button.module.css'

const Button = ({ children, onClick, type = 'button', className = '', ...props }) => {
  return (
    <button
      type={type}
      className={styles.btn}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;