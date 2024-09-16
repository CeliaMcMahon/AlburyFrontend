using System.Reflection.Metadata;
using Albury.Clusters;
using Microsoft.Azure.Cosmos;

public class CosmosClusterRepository : IClusterRepository
{
    private readonly CosmosClient _client;
    private const string databaseName = Constants.DatabaseName;
    private const string containerName = Constants.ContainerNames.Cluster;

    public CosmosClusterRepository(CosmosClient client)
    {
        _client = client;
    }

    public async Task<IEnumerable<Cluster>> GetAllAsync()
    {
        var container = _client.GetContainer(databaseName, containerName);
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
        var container = _client.GetContainer(databaseName, containerName);
        var response = await container.ReadItemAsync<Cluster>(id.ToString(), new PartitionKey(id.ToString()));
        return response.Resource;
    }
}