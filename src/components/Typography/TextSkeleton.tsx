/**
 *  Wraps text in the standard css for standard text as per Albury guidlines
 * @param param0 length of the text
 */
export function TextSkeleton({ length }: { length: number }) {
  return (
    <div className="mb-2.5 flex gap-1   ">
      <div
        className="h-3 bg-gray-200/80 rounded-full  animate-pulse"
        style={{ width: `${length / 20}ch`, maxWidth: "100%" }}
      ></div>
      <div
        className="h-3 bg-gray-200/80 rounded-full  animate-pulse"
        style={{ width: `${length / 40}ch`, maxWidth: "100%" }}
      ></div>
      <div
        className="h-3 bg-gray-200/80 rounded-full  animate-pulse"
        style={{ width: `${length / 30}ch`, maxWidth: "100%" }}
      ></div>
    </div>
  );
}

export default TextSkeleton;
