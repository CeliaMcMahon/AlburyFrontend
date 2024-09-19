using Albury.Ideas;
using MediatR;

/// <summary>
/// Command for casting a comment on an idea.
/// </summary>
/// <param name="IdeaId">The ID of the idea being commentd on.</param>
/// <param name="UserId">The ID of the user making the comment.</param>
/// <param name="Content">The content of the comment.</param>
/// <param name="CreatedAt">The date and time the comment was made.</param>
public record CommentOnIdeaCommand(Guid IdeaId, Guid UserId, string Content, DateTime CreatedAt) : IRequest<IdeaResponse>;