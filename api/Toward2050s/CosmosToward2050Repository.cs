using Albury.Toward2050s;
using Microsoft.Azure.Cosmos;

public class CosmosToward2050Repository : IToward2050Repository
{
    private readonly CosmosClient _client;

    public CosmosToward2050Repository(CosmosClient client)
    {
        _client = client;
    }

    public async Task<IEnumerable<Toward2050>> GetAllAsync()
    {
        var container = _client.GetContainer("InnovationDB", "Toward2050");
        var feedIterator = container.GetItemQueryIterator<Toward2050>();
        var toward2050s = new List<Toward2050>();

        while (feedIterator.HasMoreResults)
        {
            var response = await feedIterator.ReadNextAsync();
            toward2050s.AddRange(response);
        }

        return toward2050s;
    }

    public async Task<Toward2050> GetAsync(Guid id)
    {
        var container = _client.GetContainer("InnovationDB", "Toward2050");
        var response = await container.ReadItemAsync<Toward2050>(id.ToString(), new PartitionKey(id.ToString()));
        return response.Resource;
    }
}