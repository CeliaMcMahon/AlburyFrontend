using Albury.Clusters;
using MediatR;

/// <summary>
/// Represents a query to retrieve a specific cluster by its unique ID in the Albury system.
/// It implements IRequest<ClusterResponse> to integrate with MediatR for processing.
/// </summary>
/// <param name="Id">The unique identifier of the cluster to retrieve.</param>
public record GetClusterByIdQuery(Guid Id) : IRequest<ClusterResponse>;