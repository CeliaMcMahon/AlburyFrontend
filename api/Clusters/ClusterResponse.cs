namespace Albury.Clusters;

/// <summary>
/// Response representing a Cluster.
/// </summary>
/// <param name="Id"></param>
/// <param name="Name"></param>
/// <param name="IsActive"></param>
public record ClusterResponse(Guid Id, string Name, bool IsActive);