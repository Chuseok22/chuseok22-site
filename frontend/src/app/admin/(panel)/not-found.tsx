import { Text, Title } from "@mantine/core";

export default function AdminNotFound() {
  return (
    <>
      <Title order={1}>찾을 수 없습니다</Title>
      <Text c="dimmed">지워졌거나 없는 항목입니다. 메뉴에서 목록으로 돌아가 주세요.</Text>
    </>
  );
}
