import styles from './list.module.css' 

const List = ({ children, className, ...props }) => { 
    return ( 
        <ul className={`${styles.list} ${className || ''}`} {...props}> 
            {children} 
        </ul> 
    ) 
} 

export default List;