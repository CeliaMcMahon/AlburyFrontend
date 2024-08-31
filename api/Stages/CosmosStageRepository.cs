using Albury.Stages;
using Microsoft.Azure.Cosmos;

public class CosmosStageRepository : IStageRepository
{
    private readonly CosmosClient _client;

    public CosmosStageRepository(CosmosClient client)
    {
        _client = client;
    }

    public async Task<IEnumerable<Stage>> GetAllAsync()
    {
        var container = _client.GetContainer("InnovationDB", "Stage");
        var feedIterator = container.GetItemQueryIterator<Stage>();
        var stages = new List<Stage>();

        while (feedIterator.HasMoreResults)
        {
            var response = await feedIterator.ReadNextAsync();
            stages.AddRange(response);
        }

        return stages;
    }

    public async Task<Stage> GetAsync(Guid id)
    {
        var container = _client.GetContainer("InnovationDB", "Stage");
        var response = await container.ReadItemAsync<Stage>(id.ToString(), new PartitionKey(id.ToString()));
        return response.Resource;
    }
}