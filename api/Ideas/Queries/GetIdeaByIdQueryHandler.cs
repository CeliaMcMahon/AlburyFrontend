using Albury.Ideas;
using MediatR;

/// <summary>
/// Query hander to get an idea by its Id.
/// </summary>
public class GetIdeaByIdQueryHandler : IRequestHandler<GetIdeaByIdQuery, IdeaResponse>
{
    /// <summary>
    /// Idea repository.
    /// </summary>
    private readonly IIdeaRepository _repository;

    /// <summary>
    /// Constructor.
    /// </summary>
    /// <param name="repository">Injected idea repository.</param>
    public GetIdeaByIdQueryHandler(IIdeaRepository repository)
    {
        _repository = repository;
    }

    /// <summary>
    /// Handle the get idea by Id query.
    /// </summary>
    /// <param name="request"></param>
    /// <param name="cancellationToken"></param>
    /// <returns></returns>
    /// <exception cref="NotFoundException"></exception>
    public async Task<IdeaResponse> Handle(GetIdeaByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var idea = await _repository.GetByIdAsync(request.IdeaId);
            return idea.ToResponse();
        }
        catch (Exception ex)
        {
            throw new NotFoundException(ex.Message);
        }
    }
}