using Newtonsoft.Json;

namespace Albury.SuccessPillars;

public class SuccessPillar : IResponseRepresentable<SuccessPillarResponse>
{
    /// <summary>
    /// Converts the successPillar to a response object suitable for API communication.
    /// The unique identifier of the successPillar.
    /// </summary>
    [JsonProperty("id")]
    public Guid Id { get; private set; }

    /// <summary>
    /// The name of the successPillar.
    /// </summary>
    [JsonProperty("name")]
    public string Name { get; private set; }

    /// <summary>
    /// Whether the successPillar is visible.
    /// </summary>
    [JsonProperty("isVisible")]
    public bool IsVisible { get; private set; }

    /// <summary>
    /// Creates a new instance of the SuccessPillar class. This constructor is used when creating a new successPillar.
    /// </summary>
    /// <param name="id">The unique identifier of the successPillar.</param>
    /// <param name="name">The name of the successPillar.</param>
    /// <param name="isVisible">Whether the successPillar is visible.</param>
    public SuccessPillar(Guid id, string name, bool isVisible)
    {
        Id = id;
        Name = name;
        IsVisible = isVisible;
    }

     /// <summary>
    /// Converts the successPillar to a response object suitable for API communication.
    /// </summary>
    /// <returns>A SuccessPillarResponse object representing the current state of the SuccessPillar.</returns>
    public SuccessPillarResponse ToResponse()
    {
        return new SuccessPillarResponse(Id, Name, IsVisible);
    }
}