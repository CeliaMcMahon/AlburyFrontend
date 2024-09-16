namespace Albury.Toward2050s;

/// <summary>
/// Response representing a Toward2050.
/// </summary>
/// <param name="Id"></param>
/// <param name="Name"></param>
/// <param name="IsActive"></param>
public record Toward2050Response(Guid Id, string Name, bool IsActive);