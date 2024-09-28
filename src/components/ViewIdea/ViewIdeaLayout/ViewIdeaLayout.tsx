import { ReactNode } from "react";
import { Title } from "../../Typography";

export function ViewIdeaLayout({
  sideBarContent,
  mainColumnContent,
  comments,
  commentCount,
}: {
  sideBarContent: ReactNode;
  mainColumnContent: ReactNode;
  comments?: ReactNode;
  commentCount?: number;
}) {
  // simple two column layout wraps to 1 when small
  return (
    <div>
      <div className="flex flex-col md:gap-x-14 md:grid md:grid-cols-[1fr_350px]">
        <div className="flex flex-col col-span-1 gap-2 p-10">
          {mainColumnContent}
          {comments && (
            <div className="mt-8">
              <Title>
                Comments {commentCount ? "(" + commentCount + ")" : ""}
              </Title>
            </div>
          )}
          {comments}
        </div>
        <div className="grid flex-grow-0 grid-cols-2 gap-2 p-10 md:min-h-[calc(100vh-62px)] max-h-fit gap-y-2 md:pt-10 md:px-5 md:flex md:flex-col md:gap-5 md:col-span-1 bg-AlburyAqua md:p-3">
          {/* note buttons */}
          {sideBarContent}
        </div>
      </div>
    </div>
  );
}
