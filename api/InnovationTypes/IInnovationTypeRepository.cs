using Albury.InnovationTypes;

/// <summary>
/// Repository for innovationTypes.
/// </summary>
public interface IInnovationTypeRepository
{
    Task<InnovationType> GetByIdAsync(Guid id);

    Task<IEnumerable<InnovationType>> GetAllAsync();
}