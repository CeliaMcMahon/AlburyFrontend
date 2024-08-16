using Albury.Ideas;
using MediatR;

/// <summary>
/// Query to get all ideas.
/// </summary>
public class GetIdeasQueryHandler : IRequestHandler<GetIdeasQuery, IEnumerable<IdeaResponse>>
{
    /// <summary>
    /// Idea repository.
    /// </summary>
    private readonly IIdeaRepository _repository;

    /// <summary>
    /// Constructor.
    /// </summary>
    /// <param name="repository">Injected Idea repository.</param>
    public GetIdeasQueryHandler(IIdeaRepository repository)
    {
        _repository = repository;
    }

    /// <summary>
    /// Handle the get all ideas query.
    /// </summary>
    /// <param name="request"></param>
    /// <param name="cancellationToken"></param>
    /// <returns></returns>
    public async Task<IEnumerable<IdeaResponse>> Handle(GetIdeasQuery request, CancellationToken cancellationToken)
    {
        var ideas = await _repository.GetAllAsync();

        return ideas.Select(idea => idea.ToResponse());
    }
}