using Albury.Clusters;

public interface IClusterRepository
{
    Task<Cluster> CreateAsync(Cluster cluster);

    Task<Cluster> GetAsync(Guid id);

    Task<IEnumerable<Cluster>> GetAllAsync();
}