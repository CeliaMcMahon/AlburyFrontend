using Albury.SuccessPillars;
using Microsoft.Azure.Cosmos;

/// <summary>
/// Implements the ISuccessPillarRepository interface using Azure Cosmos DB as the backend storage.
/// This class provides methods to perform CRUD operations on SuccessPillar entities in Cosmos DB.
/// </summary>
public class CosmosSuccessPillarRepository : ISuccessPillarRepository
{
    /// <summary>
    /// The Cosmos DB client used to interact with the database.
    /// </summary>
    private readonly CosmosClient _client;

    /// <summary>
    /// The name of the Cosmos DB database containing the SuccessPillars container.
    /// </summary>
    private const string databaseName = Constants.DatabaseName;

    /// <summary>
    /// The name of the container within the database that stores SuccessPillar entities.
    /// </summary>
    private const string containerName = Constants.ContainerNames.SuccessPillar;

    /// <summary>
    /// Initializes a new instance of the CosmosSuccessPillarRepository class.
    /// </summary>
    /// <param name="cosmosClient">The CosmosClient instance used to interact with Cosmos DB, injected via dependency injection.</param>
    public CosmosSuccessPillarRepository(CosmosClient cosmosClient)
    {
        _client = cosmosClient;
    }

    /// <summary>
    /// Retrieves all SuccessPillar entities from the Cosmos DB container.
    /// </summary>
    /// <returns> An IEnumerable of all SuccessPillar entities in the container.</returns>
    public async Task<IEnumerable<SuccessPillar>> GetAllAsync()
    {
        var container = _client.GetContainer(databaseName, containerName);
        var feedIterator = container.GetItemQueryIterator<SuccessPillar>();
        var successPillars = new List<SuccessPillar>();

        while (feedIterator.HasMoreResults)
        {
            var response = await feedIterator.ReadNextAsync();
            successPillars.AddRange(response);
        }

        return successPillars;
    }

    /// <summary>
    /// Retries a SuccessPillar entity from the Cosmos DB container by its ID.
    /// </summary>
    /// <param name="id">The unique identifier of the SuccessPillar to retrieve.</param>
    /// <returns>The retrieved SuccessPillar entity.</returns>
    public async Task<SuccessPillar> GetByIdAsync(Guid id)
    {
        var container = _client.GetContainer(databaseName, containerName);
        var response = await container.ReadItemAsync<SuccessPillar>(id.ToString(), new PartitionKey(id.ToString()));
        return response.Resource;
    }
}