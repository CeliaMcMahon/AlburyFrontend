namespace Albury.Ideas;

/// <summary>
/// Repository for ideas.
/// </summary>
public interface IIdeaRepository
{
    Task<Idea> CreateAsync(Idea idea);

    Task<IEnumerable<Idea>> GetAllAsync();

    Task<Idea> UpdateAsync(Idea idea);

    Task<Idea> GetByIdAsync(Guid id);

    Task<bool> DeleteAsync(Guid id);
}