using Albury.Toward2050s;

/// <summary>
/// Repository for toward2050s.
/// </summary>
public interface IToward2050Repository
{
    Task<Toward2050> GetByIdAsync(Guid id);

    Task<IEnumerable<Toward2050>> GetAllAsync();
}