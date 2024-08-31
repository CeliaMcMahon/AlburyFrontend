using MediatR;

public class GetAllInnovationTypesQueryHandler : IRequestHandler<GetAllInnovationTypesQuery, IEnumerable<InnovationTypeResponse>>
{
    private readonly IInnovationTypeRepository _innovationTypeRepository;

    public GetAllInnovationTypesQueryHandler(IInnovationTypeRepository innovationTypeRepository)
    {
        _innovationTypeRepository = innovationTypeRepository;
    }

    public async Task<IEnumerable<InnovationTypeResponse>> Handle(GetAllInnovationTypesQuery request, CancellationToken cancellationToken)
    {
        var innovationTypes = await _innovationTypeRepository.GetAllAsync();
        return innovationTypes.Select(c => new InnovationTypeResponse(c.Id, c.Name, c.IsVisible));
    }
}