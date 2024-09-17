using Albury.Impacts;

/// <summary>
/// Repository for impacts.
/// </summary>

public interface IImpactRepository
{
  Task<Impact> GetByIdAsync(Guid id);

  Task <IEnumerable<Impact>> GetAllAsync();
}