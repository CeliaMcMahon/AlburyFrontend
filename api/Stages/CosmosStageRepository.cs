using Albury.Stages;
using Microsoft.Azure.Cosmos;

/// <summary>
/// Implements the IStageRepository interface using Azure Cosmos DB as the backend storage.
/// This class provides methods to perform CRUD operations on Stage entities in Cosmos DB.
/// </summary>
public class CosmosStageRepository : IStageRepository
{
    /// <summary>
    /// The Cosmos DB client used to interact with the database.
    /// </summary>
    private readonly CosmosClient _client;

    /// <summary>
    /// The name of the Cosmos DB database containing the Stages container.
    /// </summary>
    private const string databaseName = Constants.DatabaseName;

    /// <summary>
    /// The name of the container within the database that stores Stage entities.
    /// </summary>
    private const string containerName = Constants.ContainerNames.Stage;

    /// <summary>
    /// Initializes a new instance of the CosmosStageRepository class.
    /// </summary>
    /// <param name="cosmosClient">The CosmosClient instance used to interact with Cosmos DB, injected via dependency injection.</param>
    public CosmosStageRepository(CosmosClient cosmosClient)
    {
        _client = cosmosClient;
    }

    /// <summary>
    /// Retrieves all Stage entities from the Cosmos DB container.
    /// </summary>
    /// <returns> An IEnumerable of all Stage entities in the container.</returns>
    public async Task<IEnumerable<Stage>> GetAllAsync()
    {
        var container = _client.GetContainer(databaseName, containerName);
        var feedIterator = container.GetItemQueryIterator<Stage>();
        var stages = new List<Stage>();

        while (feedIterator.HasMoreResults)
        {
            var response = await feedIterator.ReadNextAsync();
            stages.AddRange(response);
        }

        return stages;
    }

    /// <summary>
    /// Retries a Stage entity from the Cosmos DB container by its ID.
    /// </summary>
    /// <param name="id">The unique identifier of the Stage to retrieve.</param>
    /// <returns>The retrieved Stage entity.</returns>
    public async Task<Stage> GetByIdAsync(Guid id)
    {
        var container = _client.GetContainer(databaseName, containerName);
        var response = await container.ReadItemAsync<Stage>(id.ToString(), new PartitionKey(id.ToString()));
        return response.Resource;
    }
}