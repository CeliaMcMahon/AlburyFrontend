using Albury.Impacts;
using MediatR;

/// <summary>
/// Represents a query to retrieve a specific impact by its unique ID in the Albury system.
/// It implements IRequest<ImpactResponse> to integrate with MediatR for processing.
/// </summary>
/// <param name="Id">The unique identifier of the impact to retrieve.</param>
public record GetImpactByIdQuery(Guid Id) : IRequest<ImpactResponse>;