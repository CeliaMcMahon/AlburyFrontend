import { ReactNode } from "react";
import { SubTitle,Text } from "../Typography";


export function SideBarElement({
  title, subtitle,
}: {
  title: ReactNode;
  subtitle: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <SubTitle>{subtitle}</SubTitle>
      <Text>{title}</Text>
    </div>
  );
}
