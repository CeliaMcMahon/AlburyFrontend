import { useEffect, useRef, useState } from "react";
import { ReactNode } from "react";
import { Title } from "../../Typography";

export function ViewIdeaLayout({
  sideBarContent,
  mainColumnContent,
  comments,
  commentCount,
  editMode = false,
}: {
  sideBarContent: ReactNode;
  mainColumnContent: ReactNode;
  comments?: ReactNode;
  commentCount?: number;
  editMode?: boolean;
}) {
  const [remainingHeight, setRemainingHeight] = useState(0);
  const ideaLayoutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const calculateHeight = () => {
      if (ideaLayoutRef.current) {
        const ideaLayoutHeight = ideaLayoutRef.current.offsetHeight;
        const viewportHeight = window.innerHeight;
        const heightToFill = viewportHeight - ideaLayoutHeight - 62; // 62px is the height of the navbar

        setRemainingHeight(heightToFill > 0 ? heightToFill : 0);
      }
    };

    // Run the calculation initially and whenever the window is resized
    calculateHeight();
    window.addEventListener("resize", calculateHeight);

    // Clean up the event listener on component unmount
    return () => window.removeEventListener("resize", calculateHeight);
  }, []);

  return (
    <>
      <div
        ref={ideaLayoutRef} // Attach the ref to the ideaLayout
        className="flex flex-col md:gap-x-14 md:grid md:grid-cols-[1fr_350px]"
      >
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
        <div
          className={` flex-grow-0 ${
            editMode ? "flex flex-col " : " grid grid-cols-2 "
          } gap-2 p-10 md:min-h-[calc(100vh-62px)] max-h-fit gap-y-2 md:pt-10 md:px-5 md:flex md:flex-col md:gap-5 md:col-span-1 bg-AlburyAqua md:p-3`}
        >
          {/* note buttons */}
          {sideBarContent}
        </div>
      </div>

      {/* Filler div with blue background */}
      {remainingHeight > 0 && (
        <div
          style={{ height: `${remainingHeight}px` }}
          className="bg-AlburyAqua"
        />
      )}
    </>
  );
}
