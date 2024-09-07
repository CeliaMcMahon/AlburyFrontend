using Albury.Clusters;
using MediatR;

/// <summary>
/// Handles the retrieval of a specific cluster by its unique identifier in the Albury system.
/// This class implements IRequestHandler to process GetClusterByIdQuery requests,,
/// integrating with MediatR for query handling as part of the CQRS pattern.
/// </summary>
public class GetClusterByIdQueryHandler : IRequestHandler<GetClusterByIdQuery, ClusterResponse>
{
    /// <summary>
    /// Repository for accessing Cluster entities in the data store.
    /// </summary>
    private readonly IClusterRepository _clusterRepository;

    /// <summary>
    /// Initializes a new instance of the GetClusterByIdQueryHandler class.
    /// </summary>
    /// <param name="clusterRepository">The IClusterRepository used for data access operations, injected via dependency injection.</param>
    public GetClusterByIdQueryHandler(IClusterRepository clusterRepository)
    {
        _clusterRepository = clusterRepository;
    }

    /// <summary>
    /// Handles the GetClusterByIdQuery by retrieving the specified Cluster entity from the repository.
    /// </summary>
    /// <param name="request">The GetClusterByIdQuery containing the ID of the cluster to retrieve.</param>
    /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
    /// <returns>
    /// A Task that represents the asynchronous operation, containing an ClusterResponse
    /// which represents the retrieved Cluster.
    /// </returns>
    /// <exception cref="NotFoundException">
    /// Thrown when the cluster with the specified Id is not found in the repository.
    /// This exception wraps any underlying repository exceptions for consistent error handling.
    /// </exception>
    public async Task<ClusterResponse> Handle(GetClusterByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            // Attempt to retrieve the cluster from the repository
            var cluster = await _clusterRepository.GetByIdAsync(request.Id);

            // Convert the retrieved cluster to a response object
            return cluster.ToResponse();
        }
        catch (Exception ex)
        {
            // Wrap any exceptions in a NotFoundException for consistent error handling
            throw new NotFoundException($"Cluster with id {request.Id} not found.", ex);
        }
    }
}