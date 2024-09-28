import { ReactNode } from "react";
import { SubTitle, Text } from "../../Typography";

export function SideBarElement({
  content,
  subtitle,
  hidden,
}: {
  content: ReactNode;
  subtitle: string;
  hidden?: boolean;
}) {
  if (hidden) return null;
  return (
    <div className="flex flex-col gap-1 whitespace-pre-wrap">
      <SubTitle>{subtitle}</SubTitle>
      <Text>{content}</Text>
    </div>
  );
}
