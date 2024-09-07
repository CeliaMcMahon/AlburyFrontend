using Albury.Stages;
using MediatR;

/// <summary>
/// Handles the retrieval of a specific stage by its unique identifier in the Albury system.
/// This class implements IRequestHandler to process GetStageByIdQuery requests,,
/// integrating with MediatR for query handling as part of the CQRS pattern.
/// </summary>
public class GetStageByIdQueryHandler : IRequestHandler<GetStageByIdQuery, StageResponse>
{
    /// <summary>
    /// Repository for accessing Stage entities in the data store.
    /// </summary>
    private readonly IStageRepository _stageRepository;

    /// <summary>
    /// Initializes a new instance of the GetStageByIdQueryHandler class.
    /// </summary>
    /// <param name="stageRepository">The IStageRepository used for data access operations, injected via dependency injection.</param>
    public GetStageByIdQueryHandler(IStageRepository stageRepository)
    {
        _stageRepository = stageRepository;
    }

    /// <summary>
    /// Handles the GetStageByIdQuery by retrieving the specified Stage entity from the repository.
    /// </summary>
    /// <param name="request">The GetStageByIdQuery containing the ID of the stage to retrieve.</param>
    /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
    /// <returns>
    /// A Task that represents the asynchronous operation, containing an StageResponse
    /// which represents the retrieved Stage.
    /// </returns>
    /// <exception cref="NotFoundException">
    /// Thrown when the stage with the specified Id is not found in the repository.
    /// This exception wraps any underlying repository exceptions for consistent error handling.
    /// </exception>
    public async Task<StageResponse> Handle(GetStageByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            // Attempt to retrieve the stage from the repository
            var stage = await _stageRepository.GetByIdAsync(request.Id);

            // Convert the retrieved stage to a response object
            return stage.ToResponse();
        }
        catch (Exception ex)
        {
            // Wrap any exceptions in a NotFoundException for consistent error handling
            throw new NotFoundException($"Stage with id {request.Id} not found.", ex);
        }
    }
}