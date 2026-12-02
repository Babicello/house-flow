import { Link } from '../../components';
import styles from './Home.module.css';

/** Landing page — Figma frame 1981:49756: a plain list of links to each UI example. */
export function Home() {
  return (
    <main className={styles.page}>
      <Link href="?page=member-detail">Member detail</Link>
      <Link href="?page=appointments">Available appointments</Link>
    </main>
  );
}
