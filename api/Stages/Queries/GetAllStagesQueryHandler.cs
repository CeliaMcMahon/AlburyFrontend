using Albury.Stages;
using MediatR;

/// <summary>
/// Handles the retrieval of all stages in the Albury system.
/// This class implements IRequestHandler to process GetAllStagesQuery requests,
/// integrating with MediatR for query handling as part of the CQRS pattern.
/// </summary>
public class GetAllStagesQueryHandler : IRequestHandler<GetAllStagesQuery, IEnumerable<StageResponse>>
{
    /// <summary>
    /// Repository for accessing Stage entities in the data store.
    /// </summary>
    private readonly IStageRepository _stageRepository;

    /// <summary>
    /// Initializes a new instance of the GetAllStagesQueryHandler class.
    /// </summary>
    /// <param name="stageRepository">The IStageRepository used for data access operations, injected via dependency injection.</param>
    public GetAllStagesQueryHandler(IStageRepository stageRepository)
    {
        _stageRepository = stageRepository;
    }

    /// <summary>
    /// Handles the GetAllStagesQuery by retrieving all Stage entities from the repository
    /// and converting them to StageResponse objects.
    /// </summary>
    /// <param name="request">The GetAllStagesQuery instance triggering this handler. In this case, it doesn't contain any parameters.</param>
    /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
    /// <returns>
    /// A Task that represents the asynchronous operation, containing an IEnumerable<StageResponse>
    /// which represents all the Stages in the system.
    /// </returns>
    public async Task<IEnumerable<StageResponse>> Handle(GetAllStagesQuery request, CancellationToken cancellationToken)
    {
        // Retrieve all stages from the repository
        var stages = await _stageRepository.GetAllAsync();
        
        // Convert each Stage entity to a StageResponse
        return stages.Select(c => new StageResponse(c.Id, c.Name, c.Colour, c.IsVisible));
    }
}