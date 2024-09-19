namespace Albury.Stages;

/// <summary>
/// Response representing a Stage.
/// </summary>
/// <param name="Id"></param>
/// <param name="Name"></param>
/// <param name="IsActive"></param>
/// <param name="Colour"></param>
public record StageResponse(Guid Id, string Name, string Colour, bool IsActive);