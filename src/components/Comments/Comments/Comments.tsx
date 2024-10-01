import { useSubmitComment } from "../../../hooks/Comments/useSubmitComment";
import { Idea } from "../../../types";
import Comment from "../Comment/Comment";
import CommentBox from "../CommentBox/CommentBox";
export default function Comments({
  comments,
  id,
  userId,
}: {
  comments: Idea["comments"];
  id: string;
  userId: string;
}) {
  const { commentOnIdea } = useSubmitComment();
  return (
    <>
      {comments?.map((comment) => (
        <Comment
          key={comment.id}
          id={comment.id}
          message={comment.content}
          userId={comment.userId}
          ideaId={id}
          timePosted={comment.createdAt}
        />
      ))}
      <CommentBox
        onClick={async (comment) => {
          await commentOnIdea(id, userId, comment);
        }}
      />
    </>
  );
}
