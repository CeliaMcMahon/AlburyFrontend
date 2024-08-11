using Albury.Ideas;
using MediatR;

public class GetIdeasQueryHandler : IRequestHandler<GetIdeasQuery, IEnumerable<IdeaResponse>>
{
    private readonly IIdeaRepository _repository;

    public GetIdeasQueryHandler(IIdeaRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<IdeaResponse>> Handle(GetIdeasQuery request, CancellationToken cancellationToken)
    {
        var ideas = await _repository.GetAllAsync();

        return ideas.Select(idea => idea.ToResponse());
    }
}