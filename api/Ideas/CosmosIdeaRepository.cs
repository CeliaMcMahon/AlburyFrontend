using Albury.Ideas;
using Microsoft.Azure.Cosmos;

/// <summary>
/// Implements the IIdeaRepository interface using Azure Cosmos DB as the backend storage.
/// This class provides methods to perform CRUD operations on Idea entities in Cosmos DB.
/// </summary>
public class CosmosIdeaRepository : IIdeaRepository
{
    /// <summary>
    /// The Cosmos DB client used to interact with the database.
    /// </summary>
    private readonly CosmosClient _client;

    /// <summary>
    /// The name of the Cosmos DB database containing the Ideas container.
    /// </summary>
    private const string databaseName = "AlburyInnovationDB";

    /// <summary>
    /// The name of the container within the database that stores Idea entities.
    /// </summary>
    private const string containerName = "Idea";

    /// <summary>
    /// Initializes a new instance of the CosmosIdeaRepository class.
    /// </summary>
    /// <param name="cosmosClient">The CosmosClient instance used to interact with Cosmos DB, injected via dependency injection.</param>
    public CosmosIdeaRepository(CosmosClient cosmosClient)
    {
        _client = cosmosClient;
    }

    /// <summary>
    /// Creates a new Idea entity in the Cosmos DB container.
    /// </summary>
    /// <param name="idea">The Idea entity to be created.</param>
    /// <returns>The created Idea entity.</returns>
    public async Task<Idea> CreateAsync(Idea idea)
    {
        var container = _client.GetContainer(databaseName, containerName);
        var response = await container.CreateItemAsync<Idea>(idea);
        Console.WriteLine(response.Resource);  // Consider using a proper logging mechanism instead of Console.WriteLine
        return idea;
    }

    /// <summary>
    /// Retrieves an Idea entity from the Cosmos DB container by its ID.
    /// </summary>
    /// <param name="id">The unique identifier of the Idea to retrieve.</param>
    /// <returns>The retrieved Idea entity.</returns>
    public async Task<Idea> GetAsync(Guid id)
    {
        var container = _client.GetContainer(databaseName, containerName);
        var response = await container.ReadItemAsync<Idea>(id.ToString(), new PartitionKey(id.ToString()));
        return response.Resource;
    }

    /// <summary>
    /// Updates an existing Idea entity in the Cosmos DB container.
    /// </summary>
    /// <param name="idea">The Idea entity with updated information.</param>
    /// <returns>The updated Idea entity as confirmed by the server.</returns>
    public async Task<Idea> UpdateAsync(Idea idea)
    {
        var container = _client.GetContainer(databaseName, containerName);
        var response = await container.ReplaceItemAsync<Idea>(idea, idea.Id.ToString(), new PartitionKey(idea.Id.ToString()));
        return response.Resource;
    }

    /// <summary>
    /// Retrieves all Idea entities from the Cosmos DB container.
    /// </summary>
    /// <returns>An IEnumerable of all Idea entities in the container.</returns>
    public async Task<IEnumerable<Idea>> GetAllAsync()
    {
        var container = _client.GetContainer(databaseName, containerName);
        var feedIterator = container.GetItemQueryIterator<Idea>();
        var ideas = new List<Idea>();
        while (feedIterator.HasMoreResults)
        {
            var response = await feedIterator.ReadNextAsync();
            ideas.AddRange(response);
        }
        return ideas;
    }

    /// <summary>
    /// Retrieves an Idea entity from the Cosmos DB container by its ID.
    /// This method is functionally identical to GetAsync and could be consolidated.
    /// </summary>
    /// <param name="id">The unique identifier of the Idea to retrieve.</param>
    /// <returns>The retrieved Idea entity.</returns>
    public async Task<Idea> GetByIdAsync(Guid id)
    {
        var container = _client.GetContainer(databaseName, containerName);
        var response = await container.ReadItemAsync<Idea>(id.ToString(), new PartitionKey(id.ToString()));
        return response.Resource;
    }
}