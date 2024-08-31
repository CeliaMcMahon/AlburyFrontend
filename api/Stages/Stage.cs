using Newtonsoft.Json;

namespace Albury.Stages;

public class Stage : IResponseRepresentable<StageResponse>
{
    [JsonProperty("id")]
    public Guid Id { get; private set; }

    [JsonProperty("name")]
    public string Name { get; private set; }

    [JsonProperty("colour")]
    public string Colour { get; private set; }

    [JsonProperty("isVisible")]
    public bool IsVisible { get; private set; }

    public Stage(Guid id, string name, string colour, bool isVisible)
    {
        Id = id;
        Name = name;
        Colour = colour;
        IsVisible = isVisible;
    }

    public StageResponse ToResponse()
    {
        return new StageResponse(Id, Name, Colour, IsVisible);
    }
}