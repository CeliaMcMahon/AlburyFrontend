using Newtonsoft.Json;

namespace Albury.Toward2050s;

public class Toward2050 : IResponseRepresentable<Toward2050Response>
{
    [JsonProperty("id")]
    public Guid Id { get; private set; }

    [JsonProperty("name")]
    public string Name { get; private set; }

    [JsonProperty("isVisible")]
    public bool IsVisible { get; private set; }

    public Toward2050(Guid id, string name, bool isVisible)
    {
        Id = id;
        Name = name;
        IsVisible = isVisible;
    }

    public Toward2050Response ToResponse()
    {
        return new Toward2050Response(Id, Name, IsVisible);
    }
}