using Albury.Clusters;
using MediatR;

/// <summary>
/// Handles the retrieval of all clusters in the Albury system.
/// This class implements IRequestHandler to process GetAllClustersQuery requests,
/// integrating with MediatR for query handling as part of the CQRS pattern.
/// </summary>
public class GetAllClustersQueryHandler : IRequestHandler<GetAllClustersQuery, IEnumerable<ClusterResponse>>
{
    /// <summary>
    /// Repository for accessing Cluster entities in the data store.
    /// </summary>
    private readonly IClusterRepository _clusterRepository;

    /// <summary>
    /// Initializes a new instance of the GetAllClustersQueryHandler class.
    /// </summary>
    /// <param name="clusterRepository">The IClusterRepository used for data access operations, injected via dependency injection.</param>
    public GetAllClustersQueryHandler(IClusterRepository clusterRepository)
    {
        _clusterRepository = clusterRepository;
    }

    /// <summary>
    /// Handles the GetAllClustersQuery by retrieving all Cluster entities from the repository
    /// and converting them to ClusterResponse objects.
    /// </summary>
    /// <param name="request">The GetAllClustersQuery instance triggering this handler. In this case, it doesn't contain any parameters.</param>
    /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
    /// <returns>
    /// A Task that represents the asynchronous operation, containing an IEnumerable<ClusterResponse>
    /// which represents all the Clusters in the system.
    /// </returns>
    public async Task<IEnumerable<ClusterResponse>> Handle(GetAllClustersQuery request, CancellationToken cancellationToken)
    {
        // Retrieve all clusters from the repository
        var clusters = await _clusterRepository.GetAllAsync();
        
        // Convert each Cluster entity to a ClusterResponse
        return clusters.Select(c => new ClusterResponse(c.Id, c.Name, c.IsVisible));
    }
}