import { LucideMessageCircle, ThumbsDown, ThumbsUp } from "lucide-react";

import TextSkeleton from "../Typography/TextSkeleton";
import TitleSkeleton from "../Typography/TitleSkeleton";

/**
 * Idea List Item, Displays a loading idea for use in a List.
 * @param Object Object
 * @returns ReactNode List Item for a loading Idea not interatable, just a simple placehonder to show loading
 *
 */
export function IdeaCard() {
  return (
    <div className="w-full grid grid-cols-[80px_1fr_70px] min-h-[100px] border border-slate-300 cursor-pointer rounded dropshadow">
      <div className="bg-AlburyAqua w-[60px] h-full col-span-1"></div>
      <div className="flex flex-col gap-3 p-2">
        <TitleSkeleton length={100} />
        <TextSkeleton length={300} />
        <TextSkeleton length={100} />
        <span className="flex items-center gap-6 animate-pulse text-gray-200/90  ">
          <div className="flex gap-2 font-bold">
            <ThumbsUp />
          </div>
          <div className="flex gap-2 font-bold">
            <ThumbsDown />
          </div>
          <div className="flex gap-2 font-bold">
            <LucideMessageCircle />
          </div>
        </span>
      </div>
      <div className="flex items-center justify-center "></div>
    </div>
  );
}

export default IdeaCard;
