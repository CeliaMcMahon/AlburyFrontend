using Albury.Ideas;
using MediatR;
using Microsoft.AspNetCore.Http.HttpResults;

public class GetIdeaByIdQueryHandler : IRequestHandler<GetIdeaByIdQuery, IdeaResponse>
{
    private readonly IIdeaRepository _repository;

    public GetIdeaByIdQueryHandler(IIdeaRepository repository)
    {
        _repository = repository;
    }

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