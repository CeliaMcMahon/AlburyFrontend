using Albury.Toward2050s;
using MediatR;

/// <summary>
/// Represents a query to retrieve all toward2050s in the Albury system.
/// This query is part of the CQRS (Command Query Responsibility Segregation) pattern,
/// separating the read operations.
/// It implements IRequest<IEnumerable<Toward2050Response>> to integrate with MediatR for processing,
/// returning a collection of Toward2050Response objects.
/// </summary>
public record GetAllToward2050sQuery : IRequest<IEnumerable<Toward2050Response>>;