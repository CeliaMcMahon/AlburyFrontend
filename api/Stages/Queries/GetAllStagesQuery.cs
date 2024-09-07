using Albury.Stages;
using MediatR;

/// <summary>
/// Represents a query to retrieve all stages in the Albury system.
/// This query is part of the CQRS (Command Query Responsibility Segregation) pattern,
/// separating the read operations.
/// It implements IRequest<IEnumerable<StageResponse>> to integrate with MediatR for processing,
/// returning a collection of StageResponse objects.
/// </summary>
public record GetAllStagesQuery : IRequest<IEnumerable<StageResponse>>;