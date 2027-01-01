import { LoginForm } from "@/features/auth/components/LoginForm";
import styles from "./page.module.scss";

export default function LoginPage() {
  return (
    <div className={styles.screen}>
      <p className={styles.brand}>chuseok22.</p>
      <main className={styles.main}>
        <LoginForm />
      </main>
    </div>
  );
}
