using Albury.InnovationTypes;
using MediatR;

/// <summary>
/// Represents a query to retrieve all innovationTypes in the Albury system.
/// This query is part of the CQRS (Command Query Responsibility Segregation) pattern,
/// separating the read operations.
/// It implements IRequest<IEnumerable<InnovationTypeResponse>> to integrate with MediatR for processing,
/// returning a collection of InnovationTypeResponse objects.
/// </summary>
public record GetAllInnovationTypesQuery : IRequest<IEnumerable<InnovationTypeResponse>>;