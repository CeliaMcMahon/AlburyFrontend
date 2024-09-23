using Albury.Ideas;
using MediatR;

/// <summary>
/// Command for approving an idea.
/// </summary>
/// <param name="IdeaId">The ID of the idea being approved.</param>
/// <param name="UserId">The ID of the user approving the idea.</param>
public record ApprovalOfIdeaCommand(Guid IdeaId, Guid UserId) : IRequest<IdeaResponse>;