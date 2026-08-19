import styles from './listitem.module.css' 
 
const ListItem = ({ children, className, ...props }) => { 
    return ( 
        <li className={`${styles.item} ${className || ''}`} {...props}> 
            {children} 
        </li> 
    ) 
}

export default ListItem;