using Albury.Ideas;
using MediatR;

/// <summary>
/// Query to get an idea by its Id.
/// </summary>
/// <param name="IdeaId"></param>
public record GetIdeaByIdQuery(Guid IdeaId) : IRequest<IdeaResponse>;