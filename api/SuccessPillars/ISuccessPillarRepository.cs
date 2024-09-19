using Albury.SuccessPillars;

/// <summary>
/// Repository for successPillars.
/// </summary>
public interface ISuccessPillarRepository
{
    Task<SuccessPillar> GetByIdAsync(Guid id);

    Task<IEnumerable<SuccessPillar>> GetAllAsync();
}