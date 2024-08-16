using Albury.Ideas;
using MediatR;

/// <summary>
/// Query to get all ideas.
/// </summary>
public record GetIdeasQuery : IRequest<IEnumerable<IdeaResponse>>;