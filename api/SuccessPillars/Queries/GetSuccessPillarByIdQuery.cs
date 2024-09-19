using Albury.SuccessPillars;
using MediatR;

/// <summary>
/// Represents a query to retrieve a specific successPillar by its unique ID in the Albury system.
/// It implements IRequest<SuccessPillarResponse> to integrate with MediatR for processing.
/// </summary>
/// <param name="Id">The unique identifier of the successPillar to retrieve.</param>
public record GetSuccessPillarByIdQuery(Guid Id) : IRequest<SuccessPillarResponse>;