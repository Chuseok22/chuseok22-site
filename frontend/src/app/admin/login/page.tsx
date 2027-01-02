import { LoginForm } from "@/features/auth/components/LoginForm";
import { siteLogo } from "@/shared/lib/site";
import styles from "./page.module.scss";

export default function LoginPage() {
  return (
    <div className={styles.screen}>
      <p className={styles.brand}>{siteLogo}</p>
      <main className={styles.main}>
        <LoginForm />
      </main>
    </div>
  );
}
