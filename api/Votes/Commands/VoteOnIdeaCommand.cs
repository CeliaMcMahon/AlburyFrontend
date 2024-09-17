using Albury.Ideas;
using MediatR;

/// <summary>
/// Command for casting a vote on an idea.
/// </summary>
/// <param name="IdeaId">The ID of the idea being voted on.</param>
/// <param name="UserId">The ID of the user casting the vote.</param>
/// <param name="VoteStatus">The vote status, where 1 is upvote, 0 is neutral, and -1 is downvote.</param>
public record VoteOnIdeaCommand(Guid IdeaId, Guid UserId, int VoteStatus) : IRequest<IdeaResponse>;