using Albury.Ideas;
using Microsoft.AspNetCore.Authorization;
using Microsoft.Azure.Cosmos;

/// <summary>
/// Cosmos DB implementation of the Idea repository.
/// </summary>
public class CosmosIdeaRepository : IIdeaRepository
{
    private readonly CosmosClient _client;
    private const string databaseName = "InnovationDB";
    private const string containerName = "Ideas";

    public CosmosIdeaRepository(CosmosClient cosmosClient)
    {
        _client = cosmosClient;
    }

    public async Task<Idea> CreateAsync(Idea idea)
    {
        var container = _client.GetContainer(databaseName, containerName);
        var response = await container.CreateItemAsync<Idea>(idea);
        Console.WriteLine(response.Resource);
        return idea;
    }

    public async Task<Idea> GetAsync(Guid id)
    {
        var container = _client.GetContainer(databaseName, containerName);
        var response = await container.ReadItemAsync<Idea>(id.ToString(), new PartitionKey(id.ToString()));
        return response.Resource;
    }

    public async Task<Idea> UpdateAsync(Idea idea)
    {
        var container = _client.GetContainer(databaseName, containerName);
        var response = await container.ReplaceItemAsync<Idea>(idea, idea.Id.ToString(), new PartitionKey(idea.Id.ToString()));
        return response.Resource;

    }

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

    public async Task<Idea> GetByIdAsync(Guid id)
    {
        var container = _client.GetContainer(databaseName, containerName);
        var response = await container.ReadItemAsync<Idea>(id.ToString(), new PartitionKey(id.ToString()));
        return response.Resource;
    }
}
