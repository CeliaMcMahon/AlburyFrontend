using Albury.Ideas;
using MediatR;

namespace Albury.Approvals.Handlers;

/// <summary>
/// Handles the operation of adding an approval of an existing idea.
/// This class implements IRequestHandler to process ApprovalOfIdeaCommand requests,
/// integrating with MediatR for command-query separation.
/// </summary>
public class ApprovalOfIdeaCommandHandler : IRequestHandler<ApprovalOfIdeaCommand, IdeaResponse>
{
    /// <summary>
    /// Repository for managing Idea entities in the data store.
    /// </summary>
    private readonly IIdeaRepository _repository;

    /// <summary>
    /// Initializes a new instance of the ApprovalOfIdeaCommandHandler class.
    /// </summary>
    /// <param name="repository">The IIdeaRepository used for data access operations.</param>
    public ApprovalOfIdeaCommandHandler(IIdeaRepository repository)
    {
        _repository = repository;
    }

    /// <summary>
    /// Handles the ApprovalOfIdeaCommand by retrieving the existing Idea entity,
    /// adding an approval, and persisting the changes to the data store.
    /// </summary>
    /// <param name="request">The ApprovalOfIdeaCommand containing the approval data (IdeaId, UserId, Content and CreatedAt).</param>
    /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
    /// <returns>
    /// A Task representing the asynchronous operation, containing an IdeaResponse
    /// which represents the updated Idea with the approval data.
    /// </returns>
    /// <exception cref="NotFoundException">
    /// Thrown when the idea with the specified Id is not found in the repository.
    /// </exception>
    /// <exception cref="ApprovalUpdateException">
    /// Thrown when an error occurs during the approval update process.
    /// The inner exception contains more details about the specific error.
    /// </exception>
    public async Task<IdeaResponse> Handle(ApprovalOfIdeaCommand request, CancellationToken cancellationToken)
    {
        Idea idea;

        // Retrieve the existing idea from the repository
        try
        {
            idea = await _repository.GetByIdAsync(request.IdeaId);
            if (idea == null)
            {
                throw new NotFoundException($"Idea with id {request.IdeaId} not found.");
            }
        }
        catch (NotFoundException) // Explicitly catch NotFoundException for null idea case
        {
            throw;
        }
        catch (Exception) // Catch any other repository/database exceptions and let middleware handle it
        {
            // Let the middleware handle the rest (500 Internal Server Error)
            throw;
        }

        // Add the user's approval to the Idea
        try
        {
            // If Approval is null then add approval
            if (idea.Approval == null)
            {
                idea.Approval = new Approval(request.UserId);  // Create new approval with UserId
            }
            else
            {
                // Optionally, handle re-approval or updating an existing approval.
                throw new InvalidOperationException("This idea has already been approved.");
            }

            // Persist the updated idea to the data store
            var updatedIdea = await _repository.UpdateAsync(idea);

            // Convert the updated idea to a response object
            return updatedIdea.ToResponse();
        }
        catch (Exception ex)
        {
            // Wrap any exceptions in a custom CommentUpdateException for consistent error handling
            throw new ApprovalUpdateException("An error occurred while processing the comment.", ex);
        }
    }
}
