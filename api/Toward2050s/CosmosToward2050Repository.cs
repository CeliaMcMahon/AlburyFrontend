using Albury.Toward2050s;
using Microsoft.Azure.Cosmos;

/// <summary>
/// Implements the IToward2050Repository interface using Azure Cosmos DB as the backend storage.
/// This class provides methods to perform CRUD operations on Toward2050 entities in Cosmos DB.
/// </summary>
public class CosmosToward2050Repository : IToward2050Repository
{
    /// <summary>
    /// The Cosmos DB client used to interact with the database.
    /// </summary>
    private readonly CosmosClient _client;

    /// <summary>
    /// The name of the Cosmos DB database containing the Toward2050s container.
    /// </summary>
    private const string databaseName = Constants.DatabaseName;

    /// <summary>
    /// The name of the container within the database that stores Toward2050 entities.
    /// </summary>
    private const string containerName = Constants.ContainerNames.Toward2050;

    /// <summary>
    /// Initializes a new instance of the CosmosToward2050Repository class.
    /// </summary>
    /// <param name="cosmosClient">The CosmosClient instance used to interact with Cosmos DB, injected via dependency injection.</param>
    public CosmosToward2050Repository(CosmosClient cosmosClient)
    {
        _client = cosmosClient;
    }

    /// <summary>
    /// Retrieves all Toward2050 entities from the Cosmos DB container.
    /// </summary>
    /// <returns> An IEnumerable of all Toward2050 entities in the container.</returns>
    public async Task<IEnumerable<Toward2050>> GetAllAsync()
    {
        var container = _client.GetContainer(databaseName, containerName);
        var feedIterator = container.GetItemQueryIterator<Toward2050>();
        var toward2050s = new List<Toward2050>();

        while (feedIterator.HasMoreResults)
        {
            var response = await feedIterator.ReadNextAsync();
            toward2050s.AddRange(response);
        }

        return toward2050s;
    }

    /// <summary>
    /// Retries a Toward2050 entity from the Cosmos DB container by its ID.
    /// </summary>
    /// <param name="id">The unique identifier of the Toward2050 to retrieve.</param>
    /// <returns>The retrieved Toward2050 entity.</returns>
    public async Task<Toward2050> GetByIdAsync(Guid id)
    {
        var container = _client.GetContainer(databaseName, containerName);
        var response = await container.ReadItemAsync<Toward2050>(id.ToString(), new PartitionKey(id.ToString()));
        return response.Resource;
    }
}