using MediatR;

public class GetAllStagesQueryHandler : IRequestHandler<GetAllStagesQuery, IEnumerable<StageResponse>>
{
    private readonly IStageRepository _stageRepository;

    public GetAllStagesQueryHandler(IStageRepository stageRepository)
    {
        _stageRepository = stageRepository;
    }

    public async Task<IEnumerable<StageResponse>> Handle(GetAllStagesQuery request, CancellationToken cancellationToken)
    {
        var stages = await _stageRepository.GetAllAsync();
        return stages.Select(c => new StageResponse(c.Id, c.Name, c.Colour, c.IsVisible));
    }
}