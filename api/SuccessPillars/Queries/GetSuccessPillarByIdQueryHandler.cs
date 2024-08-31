using MediatR;

public class GetSuccessPillarByIdQueryHandler : IRequestHandler<GetSuccessPillarByIdQuery, SuccessPillarResponse>
{
    private readonly ISuccessPillarRepository _successPillarRepository;

    public GetSuccessPillarByIdQueryHandler(ISuccessPillarRepository successPillarRepository)
    {
        _successPillarRepository = successPillarRepository;
    }

    public async Task<SuccessPillarResponse> Handle(GetSuccessPillarByIdQuery request, CancellationToken cancellationToken)
    {
        var successPillar = await _successPillarRepository.GetAsync(request.Id);
        return new SuccessPillarResponse(successPillar.Id, successPillar.Name, successPillar.IsVisible);
    }
}