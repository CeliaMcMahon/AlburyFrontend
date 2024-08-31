using MediatR;

public class GetAllSuccessPillarsQueryHandler : IRequestHandler<GetAllSuccessPillarsQuery, IEnumerable<SuccessPillarResponse>>
{
    private readonly ISuccessPillarRepository _successPillarRepository;

    public GetAllSuccessPillarsQueryHandler(ISuccessPillarRepository successPillarRepository)
    {
        _successPillarRepository = successPillarRepository;
    }

    public async Task<IEnumerable<SuccessPillarResponse>> Handle(GetAllSuccessPillarsQuery request, CancellationToken cancellationToken)
    {
        var successPillars = await _successPillarRepository.GetAllAsync();
        return successPillars.Select(c => new SuccessPillarResponse(c.Id, c.Name, c.IsVisible));
    }
}