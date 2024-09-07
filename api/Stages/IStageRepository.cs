using Albury.Stages;

/// <summary>
/// Repository for stages.
/// </summary>
public interface IStageRepository
{
    Task<Stage> GetByIdAsync(Guid id);

    Task<IEnumerable<Stage>> GetAllAsync();
}