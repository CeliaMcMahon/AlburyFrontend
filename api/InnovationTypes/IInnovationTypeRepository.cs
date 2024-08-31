using Albury.InnovationTypes;

public interface IInnovationTypeRepository
{
    Task<InnovationType> GetAsync(Guid id);

    Task<IEnumerable<InnovationType>> GetAllAsync();
}