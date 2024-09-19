using Albury.Impacts;
using Microsoft.Azure.Cosmos;

/// <summary>
/// Implements the IImpactRepository interface using Azure Cosmos DB as the backend storage.
/// This class provides methods to perform CRUD operations on Impact entities in Cosmos DB.
/// </summary>
public class CosmosImpactRepository : IImpactRepository
{
  /// <summary>
  /// The Cosmos DB client used to interact with the database.
  /// </summary>
  private readonly CosmosClient _client;

  /// <summary>
  /// The name of the Cosmos DB database containing the Impacts container.
  /// </summary>
  private const string databaseName = Constants.DatabaseName;

  /// <summary>
  /// The name of the container within the database that stores Impact entities.
  /// </summary>
  private const string containerName = Constants.ContainerNames.Impact;

  /// <summary>
  /// Initializes a new instance of the CosmosImpactRepository class.
  /// </summary>
  /// <param name="cosmosClient">The CosmosClient instance used to interact with Cosmos DB, injected via dependency injection.</param>
  public CosmosImpactRepository(CosmosClient cosmosClient)
  {
    _client = cosmosClient;
  }

  /// <summary>
  /// Retrieves all Impact entities from the Cosmos DB container.
  /// </summary>
  /// <returns> An IEnumerable of all Impact entities in the container.</returns>
  public async Task<IEnumerable<Impact>> GetAllAsync()
  {
    var container = _client.GetContainer(databaseName, containerName);
    var feedIterator = container.GetItemQueryIterator<Impact>();
    var impacts = new List<Impact>();

    while (feedIterator.HasMoreResults)
    {
      var response = await feedIterator.ReadNextAsync();
      impacts.AddRange(response);
    }

    return impacts;
  }

  /// <summary>
  /// Retries an Impact entity from the Cosmos DB container by its ID.
  /// </summary>
  /// <param name="id">The unique identifier of the Impact to retrieve.</param>
  /// <returns>The retrieved Impact entity.</returns>
  public async Task<Impact> GetByIdAsync(Guid id)
  {
    var container = _client.GetContainer(databaseName, containerName);
    var response = await container.ReadItemAsync<Impact>(id.ToString(), new PartitionKey(id.ToString()));
    return response.Resource;
  }
}