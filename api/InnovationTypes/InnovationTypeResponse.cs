namespace Albury.InnovationTypes;

/// <summary>
/// Response representing an InnovationType.
/// </summary>
/// <param name="Id"></param>
/// <param name="Name"></param>
/// <param name="IsActive"></param>
public record InnovationTypeResponse(Guid Id, string Name, bool IsActive);