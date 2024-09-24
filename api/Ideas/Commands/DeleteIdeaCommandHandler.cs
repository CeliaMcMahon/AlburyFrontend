using Albury.Ideas;
using MediatR;

/// <summary>
/// Handles the delete operation for an existing idea in the Albury system.
/// Implements IRequestHandler to process DeleteIdeaCommand requests.
/// </summary>
public class DeleteIdeaCommandHandler : IRequestHandler<DeleteIdeaCommand, bool>
{
    /// <summary>
    /// Repository for managing Idea entities in the data store.
    /// </summary>
    private readonly IIdeaRepository _repository;

    /// <summary>
    /// Initializes a new instance of the DeleteIdeaCommandHandler class.
    /// </summary>
    /// <param name="repository">The IIdeaRepository used for data access operations.</param>
    public DeleteIdeaCommandHandler(IIdeaRepository repository)
    {
        _repository = repository;
    }

    /// <summary>
    /// Handles the DeleteIdeaCommand by deleting the Idea entity from the repository.
    /// </summary>
    /// <param name="request">The DeleteIdeaCommand containing the ID of the idea to delete.</param>
    /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
    /// <returns>
    /// A Task that represents the asynchronous operation, containing a boolean that indicates
    /// whether the deletion was successful.
    /// </returns>
    /// <exception cref="NotFoundException">
    /// Thrown when the idea with the specified Id is not found in the repository.
    /// </exception>
    /// <exception cref="DeleteException">
    /// Thrown when an error occurs during the idea deletion process.
    /// The inner exception contains more details about the specific error.
    /// </exception>
    public async Task<bool> Handle(DeleteIdeaCommand request, CancellationToken cancellationToken)
    {
        try
        {
            // Check if the idea exists in the repository
            var idea = await _repository.GetByIdAsync(request.Id);
            if (idea == null)
            {
                throw new NotFoundException($"Idea with id {request.Id} not found.");
            }

            // Perform the deletion
            await _repository.DeleteAsync(request.Id);

            return true; // Return true if successful
        }
        catch (NotFoundException)
        {
            throw; // Re-throw not found exception
        }
        catch (Exception ex)
        {
            // Wrap any exceptions in a DeleteException for consistent error handling
            throw new DeleteException("An error occurred while deleting the idea.", ex);
        }
    }
}
