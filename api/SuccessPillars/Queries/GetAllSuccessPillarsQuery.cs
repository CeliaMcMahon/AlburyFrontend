using Albury.SuccessPillars;
using MediatR;

/// <summary>
/// Represents a query to retrieve all successPillars in the Albury system.
/// This query is part of the CQRS (Command Query Responsibility Segregation) pattern,
/// separating the read operations.
/// It implements IRequest<IEnumerable<SuccessPillarResponse>> to integrate with MediatR for processing,
/// returning a collection of SuccessPillarResponse objects.
/// </summary>
public record GetAllSuccessPillarsQuery : IRequest<IEnumerable<SuccessPillarResponse>>;