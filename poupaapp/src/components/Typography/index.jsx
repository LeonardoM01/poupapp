import styles from './typography.module.css';

const TAGS = {
  h1: 'h1',
  h2: 'h2',
  body: 'p',
};

const Typography = ({ children, variant }) => {

  const Tag = TAGS[variant] || 'p';

  const variantClass = styles[variant] || styles.body;

  return <Tag className={variantClass}>{children}</Tag>;
};

export default Typography;