using MediatR;

public class GetInnovationTypeByIdQueryHandler : IRequestHandler<GetInnovationTypeByIdQuery, InnovationTypeResponse>
{
    private readonly IInnovationTypeRepository _innovationTypeRepository;

    public GetInnovationTypeByIdQueryHandler(IInnovationTypeRepository innovationTypeRepository)
    {
        _innovationTypeRepository = innovationTypeRepository;
    }

    public async Task<InnovationTypeResponse> Handle(GetInnovationTypeByIdQuery request, CancellationToken cancellationToken)
    {
        var innovationType = await _innovationTypeRepository.GetAsync(request.Id);
        return new InnovationTypeResponse(innovationType.Id, innovationType.Name, innovationType.IsVisible);
    }
}