using Albury.Clusters;
using Microsoft.Azure.Cosmos;

/// <summary>
/// Implements the IClusterRepository interface using Azure Cosmos DB as the backend storage.
/// This class provides methods to perform CRUD operations on Cluster entities in Cosmos DB.
/// </summary>
public class CosmosClusterRepository : IClusterRepository
{
    /// <summary>
    /// The Cosmos DB client used to interact with the database.
    /// </summary>
    private readonly CosmosClient _client;

    /// <summary>
    /// The name of the Cosmos DB database containing the Clusters container.
    /// </summary>
    private const string databaseName = Constants.DatabaseName;

    /// <summary>
    /// The name of the container within the database that stores Cluster entities.
    /// </summary>
    private const string containerName = Constants.ContainerNames.Cluster;

    /// <summary>
    /// Initializes a new instance of the CosmosClusterRepository class.
    /// </summary>
    /// <param name="cosmosClient">The CosmosClient instance used to interact with Cosmos DB, injected via dependency injection.</param>
    public CosmosClusterRepository(CosmosClient cosmosClient)
    {
        _client = cosmosClient;
    }

    /// <summary>
    /// Retrieves all Cluster entities from the Cosmos DB container.
    /// </summary>
    /// <returns> An IEnumerable of all Cluster entities in the container.</returns>
    public async Task<IEnumerable<Cluster>> GetAllAsync()
    {
        var container = _client.GetContainer(databaseName, containerName);
        var feedIterator = container.GetItemQueryIterator<Cluster>();
        var clusters = new List<Cluster>();

        while (feedIterator.HasMoreResults)
        {
            var response = await feedIterator.ReadNextAsync();
            clusters.AddRange(response);
        }

        return clusters;
    }

    /// <summary>
    /// Retries a Cluster entity from the Cosmos DB container by its ID.
    /// </summary>
    /// <param name="id">The unique identifier of the Cluster to retrieve.</param>
    /// <returns>The retrieved Cluster entity.</returns>
    public async Task<Cluster> GetByIdAsync(Guid id)
    {
        var container = _client.GetContainer(databaseName, containerName);
        var response = await container.ReadItemAsync<Cluster>(id.ToString(), new PartitionKey(id.ToString()));
        return response.Resource;
    }
}