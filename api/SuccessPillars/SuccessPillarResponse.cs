namespace Albury.SuccessPillars;

/// <summary>
/// Response representing a SuccessPillar.
/// </summary>
/// <param name="Id"></param>
/// <param name="Name"></param>
/// <param name="IsActive"></param>
public record SuccessPillarResponse(Guid Id, string Name, bool IsActive);