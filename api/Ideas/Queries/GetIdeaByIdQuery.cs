using Albury.Ideas;
using MediatR;

/// <summary>
/// Represents a query to retrieve a specific idea by its unique ID in the Albury system.
/// It implements IRequest<IdeaResponse> to integrate with MediatR for processing.
/// </summary>
/// <param name="IdeaId">The unique identifier of the idea to retrieve.</param>
public record GetIdeaByIdQuery(Guid IdeaId) : IRequest<IdeaResponse>;