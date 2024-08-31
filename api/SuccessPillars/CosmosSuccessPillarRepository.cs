using Albury.SuccessPillars;
using Microsoft.Azure.Cosmos;

public class CosmosSuccessPillarRepository : ISuccessPillarRepository
{
    private readonly CosmosClient _client;

    public CosmosSuccessPillarRepository(CosmosClient client)
    {
        _client = client;
    }

    public async Task<IEnumerable<SuccessPillar>> GetAllAsync()
    {
        var container = _client.GetContainer("InnovationDB", "SuccessPillar");
        var feedIterator = container.GetItemQueryIterator<SuccessPillar>();
        var successPillars = new List<SuccessPillar>();

        while (feedIterator.HasMoreResults)
        {
            var response = await feedIterator.ReadNextAsync();
            successPillars.AddRange(response);
        }

        return successPillars;
    }

    public async Task<SuccessPillar> GetAsync(Guid id)
    {
        var container = _client.GetContainer("InnovationDB", "SuccessPillar");
        var response = await container.ReadItemAsync<SuccessPillar>(id.ToString(), new PartitionKey(id.ToString()));
        return response.Resource;
    }
}