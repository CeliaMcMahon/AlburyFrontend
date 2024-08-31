using Albury.SuccessPillars;

public interface ISuccessPillarRepository
{
    Task<SuccessPillar> GetAsync(Guid id);

    Task<IEnumerable<SuccessPillar>> GetAllAsync();
}