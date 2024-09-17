using Albury.Clusters;
using MediatR;

/// <summary>
/// Represents a query to retrieve all clusters in the Albury system.
/// This query is part of the CQRS (Command Query Responsibility Segregation) pattern,
/// separating the read operations.
/// It implements IRequest<IEnumerable<ClusterResponse>> to integrate with MediatR for processing,
/// returning a collection of ClusterResponse objects.
/// </summary>
public record GetAllClustersQuery : IRequest<IEnumerable<ClusterResponse>>;