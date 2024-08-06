/**
 *  Wraps title in the standard css for standard title as per Albury guidlines
 * @param param0 length of the title
 */
export function TitleSkeleton({ length }: { length: number }) {
  return (
    <div className="mb-2.5">
      <div
        className="h-5 bg-gray-200 rounded-md animate-pulse"
        style={{ width: `${length / 10}ch`, maxWidth: "100%" }}
      ></div>
    </div>
  );
}

export default TitleSkeleton;
