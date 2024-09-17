using Albury.Impacts;

/// <summary>
/// Repository for Impact.
/// </summary>

public interface IImpactRepository
{
  Task<Impact> GetByIdAsync(Guid id);

  Task <IEnumerable<Impact>> GetAllAsync();
}