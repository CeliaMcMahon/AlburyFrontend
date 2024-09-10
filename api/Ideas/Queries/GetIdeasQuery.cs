using Albury.Ideas;
using MediatR;

/// <summary>
/// Represents a query to retrieve all ideas in the Albury system.
/// This query is part of the CQRS (Command Query Responsibility Segregation) pattern,
/// separating the read operation from write operations.
/// It implements IRequest<IEnumerable<IdeaResponse>> to integrate with MediatR for processing,
/// returning a collection of IdeaResponse objects.
/// </summary>
public record GetIdeasQuery : IRequest<IEnumerable<IdeaResponse>>;