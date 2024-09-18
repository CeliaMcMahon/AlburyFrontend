using Newtonsoft.Json;

namespace Albury.Impacts;

public class Impact : IResponseRepresentable<ImpactResponse>
{
  /// <summary>
  /// Converts the impact to a response object suitable for API communication.
  /// The unique identifier of the impact.
  /// </summary>
  [JsonProperty("id")]
  public Guid Id { get; private set; }

  /// <summary>
  /// The name of the impact.
  /// </summary>
  [JsonProperty("name")]
  public string Name { get; private set; }

  /// <summary>
  /// Whether the impact is visible.
  /// </summary>
  [JsonProperty("isVisible")]
  public bool IsVisible { get; private set; }

  /// <summary>
  /// Creates a new instance of the Impact class. This constructor is used when creating a new impact.
  /// </summary>
  /// <param name="id">The unique identifier of the impact.</param>
  /// <param name="name">The name of the impact.</param>
  /// <param name="isVisible">Whether the impact is visible.</param>
  public Impact(Guid id, string name, bool isVisible)
  {
    Id = id;
    Name = name;
    IsVisible = isVisible;
  }

  /// <summary>
  /// Converts the impact to a response object suitable for API communicaiton.
  /// </summary>
  /// <returns> An ImpactResponse object representing the current state of the Impact.</returns>
  public ImpactResponse ToResponse()
  {
    return new ImpactResponse(Id, Name, IsVisible);
  }
}