using Albury.Stages;

public interface IStageRepository
{
    Task<Stage> GetAsync(Guid id);

    Task<IEnumerable<Stage>> GetAllAsync();
}