using Newtonsoft.Json;

namespace Albury.Clusters;

public class Cluster : IResponseRepresentable<ClusterResponse>
{
    /// <summary>
    /// Converts the cluster to a response object suitable for API communication.
    /// The unique identifier of the cluster.
    /// </summary>
    [JsonProperty("id")]
    public Guid Id { get; private set; }

    /// <summary>
    /// The name of the cluster.
    /// </summary>
    [JsonProperty("name")]
    public string Name { get; private set; }

    /// <summary>
    /// Whether the cluster is visible.
    /// </summary>
    [JsonProperty("isVisible")]
    public bool IsVisible { get; private set; }

    /// <summary>
    /// Creates a new instance of the Cluster class. This constructor is used when creating a new cluster.
    /// </summary>
    /// <param name="id">The unique identifier of the cluster.</param>
    /// <param name="name">The name of the cluster.</param>
    /// <param name="isVisible">Whether the cluster is visible.</param>
    public Cluster(Guid id, string name, bool isVisible)
    {
        Id = id;
        Name = name;
        IsVisible = isVisible;
    }

     /// <summary>
    /// Converts the cluster to a response object suitable for API communication.
    /// </summary>
    /// <returns>A ClusterResponse object representing the current state of the Cluster.</returns>
    public ClusterResponse ToResponse()
    {
        return new ClusterResponse(Id, Name, IsVisible);
    }
}