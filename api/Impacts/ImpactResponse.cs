namespace Albury.Impacts;

/// <summary>
/// Response representing an Impact
/// </summary>
/// <param name="Id"></param>
/// <param name="Name"></param>
/// <param name="IsActive"></param>

public record ImpactResponse(Guid Id, string Name, bool IsActive);