using Albury.InnovationTypes;
using Microsoft.Azure.Cosmos;

public class CosmosInnovationTypeRepository : IInnovationTypeRepository
{
    private readonly CosmosClient _client;

    public CosmosInnovationTypeRepository(CosmosClient client)
    {
        _client = client;
    }

    public async Task<IEnumerable<InnovationType>> GetAllAsync()
    {
        var container = _client.GetContainer("InnovationDB", "InnovationType");
        var feedIterator = container.GetItemQueryIterator<InnovationType>();
        var innovationTypes = new List<InnovationType>();

        while (feedIterator.HasMoreResults)
        {
            var response = await feedIterator.ReadNextAsync();
            innovationTypes.AddRange(response);
        }

        return innovationTypes;
    }

    public async Task<InnovationType> GetAsync(Guid id)
    {
        var container = _client.GetContainer("InnovationDB", "InnovationType");
        var response = await container.ReadItemAsync<InnovationType>(id.ToString(), new PartitionKey(id.ToString()));
        return response.Resource;
    }
}