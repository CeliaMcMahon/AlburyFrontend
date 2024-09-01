using Albury.Clusters;

public interface IClusterRepository
{
    Task<Cluster> GetAsync(Guid id);

    Task<IEnumerable<Cluster>> GetAllAsync();
}