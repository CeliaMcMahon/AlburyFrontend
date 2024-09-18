using Albury.Impacts;
using MediatR;

/// <summary>
/// Represents a query to retrieve all impacts in the Albury system.
/// This query is part of the CQRS (Command Query Responsibility Segregation) pattern,
/// separating the read operations.
/// It implements IRequest<IEnumerable<ImpactResponse>> to integrate with MediatR for processing,
/// returning a collection of ImpactResponse objects.
/// </summary>
public record GetAllImpactsQuery : IRequest<IEnumerable<ImpactResponse>>;