using Newtonsoft.Json;

namespace Albury.Toward2050s;

public class Toward2050 : IResponseRepresentable<Toward2050Response>
{
    /// <summary>
    /// Converts the toward2050 to a response object suitable for API communication.
    /// The unique identifier of the toward2050.
    /// </summary>
    [JsonProperty("id")]
    public Guid Id { get; private set; }

    /// <summary>
    /// The name of the toward2050.
    /// </summary>
    [JsonProperty("name")]
    public string Name { get; private set; }

    /// <summary>
    /// Whether the toward2050 is visible.
    /// </summary>
    [JsonProperty("isVisible")]
    public bool IsVisible { get; private set; }

    /// <summary>
    /// Creates a new instance of the Toward2050 class. This constructor is used when creating a new toward2050.
    /// </summary>
    /// <param name="id">The unique identifier of the toward2050.</param>
    /// <param name="name">The name of the toward2050.</param>
    /// <param name="isVisible">Whether the toward2050 is visible.</param>
    public Toward2050(Guid id, string name, bool isVisible)
    {
        Id = id;
        Name = name;
        IsVisible = isVisible;
    }

     /// <summary>
    /// Converts the toward2050 to a response object suitable for API communication.
    /// </summary>
    /// <returns>A Toward2050Response object representing the current state of the Toward2050.</returns>
    public Toward2050Response ToResponse()
    {
        return new Toward2050Response(Id, Name, IsVisible);
    }
}