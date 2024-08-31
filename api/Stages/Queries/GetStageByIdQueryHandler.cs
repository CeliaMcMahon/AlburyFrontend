using MediatR;

public class GetStageByIdQueryHandler : IRequestHandler<GetStageByIdQuery, StageResponse>
{
    private readonly IStageRepository _stageRepository;

    public GetStageByIdQueryHandler(IStageRepository stageRepository)
    {
        _stageRepository = stageRepository;
    }

    public async Task<StageResponse> Handle(GetStageByIdQuery request, CancellationToken cancellationToken)
    {
        var stage = await _stageRepository.GetAsync(request.Id);
        return new StageResponse(stage.Id, stage.Name, stage.Colour, stage.IsVisible);
    }
}