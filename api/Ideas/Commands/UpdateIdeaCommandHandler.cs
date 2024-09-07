using Albury.Ideas;
using MediatR;

/// <summary>
/// Handles the update operation for an existing idea in the Albury system.
/// This class implements IRequestHandler to process UpdateIdeaCommand requests,
/// integrating with MediatR for command-query separation.
/// </summary>
public class UpdateIdeaCommandHandler : IRequestHandler<UpdateIdeaCommand, IdeaResponse>
{
    /// <summary>
    /// Repository for managing Idea entities in the data store.
    /// </summary>
    private readonly IIdeaRepository _repository;

    /// <summary>
    /// Initializes a new instance of the UpdateIdeaCommandHandler class.
    /// </summary>
    /// <param name="repository">The IIdeaRepository used for data access operations.</param>
    public UpdateIdeaCommandHandler(IIdeaRepository repository)
    {
        _repository = repository;
    }

    /// <summary>
    /// Handles the UpdateIdeaCommand by retrieving the existing Idea entity,
    /// updating its properties, and persisting the changes to the data store.
    /// </summary>
    /// <param name="request">The UpdateIdeaCommand containing the updated data for the idea.</param>
    /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
    /// <returns>
    /// A Task that represents the asynchronous operation, containing an IdeaResponse
    /// which represents the updated Idea.
    /// </returns>
    /// <exception cref="NotFoundException">
    /// Thrown when the idea with the specified Id is not found in the repository.
    /// </exception>
    /// <exception cref="UpdateException">
    /// Thrown when an error occurs during the idea update process.
    /// The inner exception contains more details about the specific error.
    /// </exception>
    public async Task<IdeaResponse> Handle(UpdateIdeaCommand request, CancellationToken cancellationToken)
    {
        Idea idea;

        // Retrieve the existing idea from the repository
        try
        {
            idea = await _repository.GetByIdAsync(request.Id);
        }
        catch (Exception ex)
        {
            throw new NotFoundException($"Idea with id {request.Id} not found.", ex);
        }

        // Update the idea with the new data and persist changes
        try
        {
            idea.Update(
                request.Name,
                request.Description,
                request.Benefit,
                request.ProgressUpdate,
                request.InnovationMetric,
                request.KeyStakeholders,
                request.StrategyAlignment,
                request.PanelDate,
                request.InnovationScore,
                request.AssignedClusterId,
                request.IdeatorClusterId,
                request.StageId,
                request.InnovationTypeId,
                request.Towards2050Ids,
                request.SuccessPillarIds,
                request.ImpactIds
            );

            // Persist the updated idea to the data store
            await _repository.UpdateAsync(idea);

            // Convert the updated idea to a response object
            return idea.ToResponse();
        }
        catch (Exception ex)
        {
            // Wrap any exceptions in an UpdateException for consistent error handling
            throw new UpdateException("An error occurred while updating the idea.", ex);
        }
    }
}