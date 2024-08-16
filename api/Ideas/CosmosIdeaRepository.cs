using Albury.Ideas;
using Microsoft.Azure.Cosmos;

/// <summary>
/// Cosmos DB implementation of the Idea repository.
/// </summary>
public class CosmosIdeaRepository : IIdeaRepository
{
    /// <summary>
    /// Cosmos client.
    /// </summary>
    private readonly CosmosClient _client;

    /// <summary>
    /// Database name.
    /// </summary>
    private const string databaseName = "InnovationDB";

    /// <summary>
    /// Container name.
    /// </summary>
    private const string containerName = "Ideas";

    /// <summary>
    /// Constructor.
    /// </summary>
    /// <param name="cosmosClient">Injected cosmos client.</param>
    public CosmosIdeaRepository(CosmosClient cosmosClient)
    {
        _client = cosmosClient;
    }

    /// <summary>
    /// Save idea to Cosmos DB.
    /// </summary>
    /// <param name="idea"></param>
    /// <returns></returns>
    public async Task<Idea> CreateAsync(Idea idea)
    {
        var container = _client.GetContainer(databaseName, containerName);
        var response = await container.CreateItemAsync<Idea>(idea);
        Console.WriteLine(response.Resource);
        return idea;
    }

    /// <summary>
    /// Get an idea from Cosmos DB.
    /// </summary>
    /// <param name="id"></param>
    /// <returns></returns>
    public async Task<Idea> GetAsync(Guid id)
    {
        var container = _client.GetContainer(databaseName, containerName);
        var response = await container.ReadItemAsync<Idea>(id.ToString(), new PartitionKey(id.ToString()));
        return response.Resource;
    }

    /// <summary>
    /// Update an idea in Cosmos DB.
    /// </summary>
    /// <param name="idea"></param>
    /// <returns></returns>
    public async Task<Idea> UpdateAsync(Idea idea)
    {
        var container = _client.GetContainer(databaseName, containerName);
        var response = await container.ReplaceItemAsync<Idea>(idea, idea.Id.ToString(), new PartitionKey(idea.Id.ToString()));
        return response.Resource;
    }

    /// <summary>
    /// Get all ideas from Cosmos DB.
    /// </summary>
    /// <returns></returns>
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
    /// Get an idea by its Id from Cosmos DB.
    /// </summary>
    /// <param name="id"></param>
    /// <returns></returns>
    public async Task<Idea> GetByIdAsync(Guid id)
    {
        var container = _client.GetContainer(databaseName, containerName);
        var response = await container.ReadItemAsync<Idea>(id.ToString(), new PartitionKey(id.ToString()));
        return response.Resource;
    }
}
