using Albury.Clusters;

/// <summary>
/// Repository for clusters.
/// </summary>
public interface IClusterRepository
{
    Task<Cluster> GetByIdAsync(Guid id);

    Task<IEnumerable<Cluster>> GetAllAsync();
}