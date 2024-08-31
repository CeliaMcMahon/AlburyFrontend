using Newtonsoft.Json;

namespace Albury.SuccessPillars;

public class SuccessPillar : IResponseRepresentable<SuccessPillarResponse>
{
    [JsonProperty("id")]
    public Guid Id { get; private set; }

    [JsonProperty("name")]
    public string Name { get; private set; }

    [JsonProperty("isVisible")]
    public bool IsVisible { get; private set; }

    public SuccessPillar(Guid id, string name, bool isVisible)
    {
        Id = id;
        Name = name;
        IsVisible = isVisible;
    }

    public SuccessPillarResponse ToResponse()
    {
        return new SuccessPillarResponse(Id, Name, IsVisible);
    }
}