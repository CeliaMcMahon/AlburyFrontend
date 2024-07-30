import { ReactNode } from "react";

/**
 *  Wraps text in the standard css for a subtitle as per Albury guidlines
 * @param param0 children
 */

export function SubTitle({ children }: { children: ReactNode }) {
  return (
    <div className="text-xl font-bold text-black font-neuton">{children}</div>
  );
}

export default SubTitle;
