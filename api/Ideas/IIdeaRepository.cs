namespace Albury.Ideas;

/// <summary>
/// Repository for ideas.
/// </summary>
public interface IIdeaRepository
{
    Task<Idea> CreateAsync(Idea idea);

    Task<IEnumerable<Idea>> GetAllAsync();

    Task<Idea> GetAsync(Guid id);

    Task<Idea> UpdateAsync(Idea idea);

    Task<Idea> GetByIdAsync(Guid id);
}