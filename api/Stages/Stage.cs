using Newtonsoft.Json;

namespace Albury.Stages;

public class Stage : IResponseRepresentable<StageResponse>
{
    /// <summary>
    /// Converts the stage to a response object suitable for API communication.
    /// The unique identifier of the stage.
    /// </summary>
    [JsonProperty("id")]
    public Guid Id { get; private set; }

    /// <summary>
    /// The name of the stage.
    /// </summary>
    [JsonProperty("name")]
    public string Name { get; private set; }

    /// <summary>
    /// The colour of the stage.
    /// </summary>
    [JsonProperty("colour")]
    public string Colour { get; private set; }

    /// <summary>
    /// Whether the stage is visible.
    /// </summary>
    [JsonProperty("isVisible")]
    public bool IsVisible { get; private set; }
    
    /// <summary>
    /// Creates a new instance of the Stage class. This constructor is used when creating a new stage.
    /// </summary>
    /// <param name="id">The unique identifier of the stage.</param>
    /// <param name="name">The name of the stage.</param>
    /// <param name="colour">The colour of the stage.</param>
    /// <param name="isVisible">Whether the stage is visible.</param>
    public Stage(Guid id, string name, string colour, bool isVisible)
    {
        Id = id;
        Name = name;
        Colour = colour;
        IsVisible = isVisible;
    }

    /// <summary>
    /// Converts the stage to a response object suitable for API communication.
    /// </summary>
    /// <returns>A StageResponse object representing the current state of the Stage.</returns>
    public StageResponse ToResponse()
    {
        return new StageResponse(Id, Name, Colour, IsVisible);
    }
}