using Albury.Toward2050s;
using MediatR;

/// <summary>
/// Represents a query to retrieve a specific toward2050 by its unique ID in the Albury system.
/// It implements IRequest<Toward2050Response> to integrate with MediatR for processing.
/// </summary>
/// <param name="Id">The unique identifier of the toward2050 to retrieve.</param>
public record GetToward2050ByIdQuery(Guid Id) : IRequest<Toward2050Response>;