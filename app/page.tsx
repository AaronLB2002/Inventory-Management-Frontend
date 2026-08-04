import Image from "next/image";
import styles from "./index.module.css";

import { Button } from "../components/ui/button";

export default function Home() {
  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.overlay}>
          <Button variant="main">Inventory Management System</Button>
        </div>
      </section>
    </div>
  );
}
