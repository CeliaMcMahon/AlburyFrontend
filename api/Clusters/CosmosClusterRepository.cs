using Albury.Clusters;
using Microsoft.Azure.Cosmos;

public class CosmosClusterRepository : IClusterRepository
{
    private readonly CosmosClient _client;

    public CosmosClusterRepository(CosmosClient client)
    {
        _client = client;
    }

    public async Task<Cluster> CreateAsync(Cluster cluster)
    {
        var container = _client.GetContainer("InnovationDB", "Clusters");
        var response = await container.CreateItemAsync(cluster, new PartitionKey(cluster.Id.ToString()));
        return response.Resource;
    }

    public async Task<IEnumerable<Cluster>> GetAllAsync()
    {
        var container = _client.GetContainer("InnovationDB", "Clusters");
        var feedIterator = container.GetItemQueryIterator<Cluster>();
        var clusters = new List<Cluster>();

        while (feedIterator.HasMoreResults)
        {
            var response = await feedIterator.ReadNextAsync();
            clusters.AddRange(response);
        }

        return clusters;
    }

    public async Task<Cluster> GetAsync(Guid id)
    {
        var container = _client.GetContainer("InnovationDB", "Clusters");
        var response = await container.ReadItemAsync<Cluster>(id.ToString(), new PartitionKey(id.ToString()));
        return response.Resource;
    }
}