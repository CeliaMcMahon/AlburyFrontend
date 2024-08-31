using Albury.Toward2050s;

public interface IToward2050Repository
{
    Task<Toward2050> GetAsync(Guid id);

    Task<IEnumerable<Toward2050>> GetAllAsync();
}