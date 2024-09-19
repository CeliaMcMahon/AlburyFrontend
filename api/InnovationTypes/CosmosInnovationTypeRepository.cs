using Albury.InnovationTypes;
using Microsoft.Azure.Cosmos;

/// <summary>
/// Implements the IInnovationTypeRepository interface using Azure Cosmos DB as the backend storage.
/// This class provides methods to perform CRUD operations on InnovationType entities in Cosmos DB.
/// </summary>
public class CosmosInnovationTypeRepository : IInnovationTypeRepository
{
    /// <summary>
    /// The Cosmos DB client used to interact with the database.
    /// </summary>
    private readonly CosmosClient _client;

    /// <summary>
    /// The name of the Cosmos DB database containing the InnovationTypes container.
    /// </summary>
    private const string databaseName = Constants.DatabaseName;

    /// <summary>
    /// The name of the container within the database that stores InnovationType entities.
    /// </summary>
    private const string containerName = Constants.ContainerNames.InnovationType;

    /// <summary>
    /// Initializes a new instance of the CosmosInnovationTypeRepository class.
    /// </summary>
    /// <param name="cosmosClient">The CosmosClient instance used to interact with Cosmos DB, injected via dependency injection.</param>
    public CosmosInnovationTypeRepository(CosmosClient cosmosClient)
    {
        _client = cosmosClient;
    }

    /// <summary>
    /// Retrieves all InnovationType entities from the Cosmos DB container.
    /// </summary>
    /// <returns> An IEnumerable of all InnovationType entities in the container.</returns>
    public async Task<IEnumerable<InnovationType>> GetAllAsync()
    {
        var container = _client.GetContainer(databaseName, containerName);
        var feedIterator = container.GetItemQueryIterator<InnovationType>();
        var innovationTypes = new List<InnovationType>();

        while (feedIterator.HasMoreResults)
        {
            var response = await feedIterator.ReadNextAsync();
            innovationTypes.AddRange(response);
        }

        return innovationTypes;
    }

    /// <summary>
    /// Retries an InnovationType entity from the Cosmos DB container by its ID.
    /// </summary>
    /// <param name="id">The unique identifier of the InnovationType to retrieve.</param>
    /// <returns>The retrieved InnovationType entity.</returns>
    public async Task<InnovationType> GetByIdAsync(Guid id)
    {
        var container = _client.GetContainer(databaseName, containerName);
        var response = await container.ReadItemAsync<InnovationType>(id.ToString(), new PartitionKey(id.ToString()));
        return response.Resource;
    }
}