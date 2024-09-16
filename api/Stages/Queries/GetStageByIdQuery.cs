using Albury.Stages;
using MediatR;

/// <summary>
/// Represents a query to retrieve a specific stage by its unique ID in the Albury system.
/// It implements IRequest<StageResponse> to integrate with MediatR for processing.
/// </summary>
/// <param name="Id">The unique identifier of the stage to retrieve.</param>
public record GetStageByIdQuery(Guid Id) : IRequest<StageResponse>;