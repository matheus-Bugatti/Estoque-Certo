import Link from 'next/link'
import styles from '@/components/Header/Header.module.css'
import Image from 'next/image'
import { IoSearch } from 'react-icons/io5'

export default function Header() {
    return (
        <header className={styles.header}>
            {/*logo*/}
            <div className={styles.logo}>
                <Link href='/'>
                    <Image src='/favicon.svg' alt='Logo' width={40} height={40} />
                    <span>Estoque Certo</span>
                </Link>
            </div>
            <div className={styles.searchBar}>
                <input type='text' placeholder='Buscar "Apartamento"' />
                <div className={styles.searchBtn}>
                    <IoSearch size={20} />
                </div>
            </div>

            {/*Menu*/}
            <div className={styles.navbar}>
                <ul>
                    <li>
                        <Link href='/signin' className={styles.loginBtn}>
                            Entrar
                        </Link>
                    </li>
                    <li>
                        <Link href='/' className={styles.anunciarBtn}>
                            Anunciar Grátis
                        </Link>
                    </li>
                </ul>

            </div>
        </header>
    )
}