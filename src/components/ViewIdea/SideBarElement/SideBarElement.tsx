import { ReactNode } from "react";
import { SubTitle,Text } from "../../Typography";


export function SideBarElement({
   content, subtitle,
}: {
  content: ReactNode;
  subtitle: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <SubTitle>{subtitle}</SubTitle>
      <Text>{content}</Text>
    </div>
  );
}
