using Albury.InnovationTypes;
using MediatR;

/// <summary>
/// Represents a query to retrieve a specific innovationType by its unique ID in the Albury system.
/// It implements IRequest<InnovationTypeResponse> to integrate with MediatR for processing.
/// </summary>
/// <param name="Id">The unique identifier of the innovationType to retrieve.</param>
public record GetInnovationTypeByIdQuery(Guid Id) : IRequest<InnovationTypeResponse>;