"use client";

import { ActionIcon, Breadcrumbs, Button, Drawer, NavLink, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconExternalLink, IconLayoutDashboard, IconLogout, IconMenu2 } from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useTransition } from "react";
import { runAction } from "@/shared/lib/runAction";
import { confirmDiscard } from "@/shared/lib/unsavedChanges";
import { siteLogo } from "@/shared/lib/site";
import { type AdminArea, adminHomePath } from "./adminAreas";
import styles from "./AdminShell.module.scss";

interface AdminShellProps {
  areas: readonly AdminArea[];
  onLogOut: () => Promise<never>;
  children: ReactNode;
}

const home: AdminArea = { href: adminHomePath, label: "홈", icon: <IconLayoutDashboard /> };

export function AdminShell({ areas, onLogOut, children }: AdminShellProps) {
  const [isMenuOpen, menu] = useDisclosure(false);
  const [isLoggingOut, startLogOut] = useTransition();
  const pathname = usePathname();
  // 영역은 하위 화면에서도 현재 위치다. 홈은 모든 주소의 앞부분이라 똑같을 때만 현재다
  const current = areas.find(({ href }) => pathname === href || pathname.startsWith(`${href}/`)) ?? home;

  // 전환(transition) 안에서 확인 창을 열면 전환이 끝날 때까지 그려지지 않으므로 먼저 묻는다
  const logOut = async () => {
    if (!(await confirmDiscard())) return;
    startLogOut(async () => {
      await runAction(onLogOut);
    });
  };

  const link = ({ href, label, icon }: AdminArea) => (
    <li key={href}>
      <NavLink
        component={Link}
        href={href}
        label={label}
        leftSection={icon}
        aria-current={current.href === href ? "page" : undefined}
        classNames={{ root: styles.item, section: styles.itemIcon, label: styles.itemLabel }}
        onClick={menu.close}
      />
    </li>
  );

  const navigation = (
    <nav aria-label="관리 메뉴">
      <ul className={styles.list}>{link(home)}</ul>
      <p className={styles.groupLabel}>콘텐츠</p>
      <ul className={styles.list}>{areas.map(link)}</ul>
    </nav>
  );
  const brand = (
    <span className={styles.brand}>
      {siteLogo} <small>관리자</small>
    </span>
  );

  return (
    <div className={styles.shell}>
      <div className={styles.rail}>
        {brand}
        {navigation}
      </div>
      <Drawer
        opened={isMenuOpen}
        onClose={menu.close}
        title={brand}
        size="var(--layout-admin-rail)"
        closeButtonProps={{ "aria-label": "메뉴 닫기" }}
        classNames={{ content: styles.drawer, header: styles.drawerHeader, close: styles.drawerClose }}
      >
        {navigation}
      </Drawer>
      <div className={styles.column}>
        <header className={styles.bar}>
          <ActionIcon className={styles.menuButton} aria-label="메뉴 열기" aria-haspopup="dialog" onClick={menu.open}>
            <IconMenu2 />
          </ActionIcon>
          <Breadcrumbs className={styles.crumbs}>
            {current !== home ? <Link href={adminHomePath}>{home.label}</Link> : null}
            {pathname.startsWith(`${current.href}/`) && current !== home ? (
              <Link href={current.href}>{current.label}</Link>
            ) : (
              <Text span fw="var(--font-weight-semibold)" aria-current="page">
                {current.label}
              </Text>
            )}
          </Breadcrumbs>
          <Button
            component="a"
            href="/"
            target="_blank"
            rel="noopener"
            variant="default"
            leftSection={<IconExternalLink />}
            classNames={{ root: styles.barButton, section: styles.barIcon, label: styles.barLabel }}
          >
            사이트 보기
          </Button>
          <Button
            variant="subtle"
            loading={isLoggingOut}
            leftSection={<IconLogout />}
            classNames={{ root: styles.barButton, section: styles.barIcon, label: styles.barLabel }}
            onClick={logOut}
          >
            로그아웃
          </Button>
        </header>
        <main className={styles.main}>{children}</main>
      </div>
    </div>
  );
}
