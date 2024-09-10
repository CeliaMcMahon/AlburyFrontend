using Newtonsoft.Json;

namespace Albury.Clusters;

public class Cluster : IResponseRepresentable<ClusterResponse>
{
    [JsonProperty("id")]
    public Guid Id { get; private set; }

    [JsonProperty("name")]
    public string Name { get; private set; }

    [JsonProperty("isVisible")]
    public bool IsVisible { get; private set; }

    public Cluster(Guid id, string name, bool isVisible)
    {
        Id = id;
        Name = name;
        IsVisible = isVisible;
    }

    public ClusterResponse ToResponse()
    {
        return new ClusterResponse(Id, Name, IsVisible);
    }
}