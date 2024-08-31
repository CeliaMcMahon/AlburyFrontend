using Newtonsoft.Json;

namespace Albury.InnovationTypes;

public class InnovationType : IResponseRepresentable<InnovationTypeResponse>
{
    [JsonProperty("id")]
    public Guid Id { get; private set; }

    [JsonProperty("name")]
    public string Name { get; private set; }

    [JsonProperty("isVisible")]
    public bool IsVisible { get; private set; }

    public InnovationType(Guid id, string name, bool isVisible)
    {
        Id = id;
        Name = name;
        IsVisible = isVisible;
    }

    public InnovationTypeResponse ToResponse()
    {
        return new InnovationTypeResponse(Id, Name, IsVisible);
    }
}