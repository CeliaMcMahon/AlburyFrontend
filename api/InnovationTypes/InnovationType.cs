using Newtonsoft.Json;

namespace Albury.InnovationTypes;

public class InnovationType : IResponseRepresentable<InnovationTypeResponse>
{
    /// <summary>
    /// Converts the innovationType to a response object suitable for API communication.
    /// The unique identifier of the innovationType.
    /// </summary>
    [JsonProperty("id")]
    public Guid Id { get; private set; }

    /// <summary>
    /// The name of the innovationType.
    /// </summary>
    [JsonProperty("name")]
    public string Name { get; private set; }

    /// <summary>
    /// Whether the innovationType is visible.
    /// </summary>
    [JsonProperty("isVisible")]
    public bool IsVisible { get; private set; }

    /// <summary>
    /// Creates a new instance of the InnovationType class. This constructor is used when creating a new innovationType.
    /// </summary>
    /// <param name="id">The unique identifier of the innovationType.</param>
    /// <param name="name">The name of the innovationType.</param>
    /// <param name="isVisible">Whether the innovationType is visible.</param>
    public InnovationType(Guid id, string name, bool isVisible)
    {
        Id = id;
        Name = name;
        IsVisible = isVisible;
    }

     /// <summary>
    /// Converts the innovationType to a response object suitable for API communication.
    /// </summary>
    /// <returns>An InnovationTypeResponse object representing the current state of the InnovationType.</returns>
    public InnovationTypeResponse ToResponse()
    {
        return new InnovationTypeResponse(Id, Name, IsVisible);
    }
}