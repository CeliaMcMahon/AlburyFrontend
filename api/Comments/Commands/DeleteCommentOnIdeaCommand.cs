using MediatR;

namespace Albury.Comments.Commands
{
    /// <summary>
    /// Command for deleting a comment on an idea.
    /// </summary>
    /// <param name="IdeaId">The ID of the idea the comment belongs to.</param>
    /// <param name="CommentId">The ID of the comment to delete.</param>
    public record DeleteCommentOnIdeaCommand(Guid IdeaId, Guid CommentId) : IRequest<bool>;
}
