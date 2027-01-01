import Link from "next/link";
import styles from "./AdminTodoList.module.scss";

export interface AdminTodo {
  href: string;
  label: string;
  message: string;
}

export function AdminTodoList({ items }: { items: readonly AdminTodo[] }) {
  if (items.length === 0) return <p>모두 채웠습니다.</p>;

  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={`${item.href} ${item.message}`}>
          <Link className={styles.row} href={item.href}>
            <span>{item.message}</span>
            <span className={styles.label}>{item.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
