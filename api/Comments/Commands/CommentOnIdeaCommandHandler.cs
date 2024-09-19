using Albury.Ideas;
using MediatR;

namespace Albury.Comments.Handlers;

/// <summary>
/// Handles the operation of adding a comment on an existing idea.
/// This class implements IRequestHandler to process CommentOnIdeaCommand requests,
/// integrating with MediatR for command-query separation.
/// </summary>
public class CommentOnIdeaCommandHandler : IRequestHandler<CommentOnIdeaCommand, IdeaResponse>
{
    /// <summary>
    /// Repository for managing Idea entities in the data store.
    /// </summary>
    private readonly IIdeaRepository _repository;

    /// <summary>
    /// Initializes a new instance of the CommentOnIdeaCommandHandler class.
    /// </summary>
    /// <param name="repository">The IIdeaRepository used for data access operations.</param>
    public CommentOnIdeaCommandHandler(IIdeaRepository repository)
    {
        _repository = repository;
    }

    /// <summary>
    /// Handles the CommentOnIdeaCommand by retrieving the existing Idea entity,
    /// adding a comment, and persisting the changes to the data store.
    /// </summary>
    /// <param name="request">The CommentOnIdeaCommand containing the comment data (IdeaId, UserId, Content and CreatedAt).</param>
    /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
    /// <returns>
    /// A Task representing the asynchronous operation, containing an IdeaResponse
    /// which represents the updated Idea with the new comment data.
    /// </returns>
    /// <exception cref="NotFoundException">
    /// Thrown when the idea with the specified Id is not found in the repository.
    /// </exception>
    /// <exception cref="CommentUpdateException">
    /// Thrown when an error occurs during the comment update process.
    /// The inner exception contains more details about the specific error.
    /// </exception>
    public async Task<IdeaResponse> Handle(CommentOnIdeaCommand request, CancellationToken cancellationToken)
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

        // Add the user's comment to the Idea
        try
        {
            // Create a new comment with the current DateTime for CreatedAt
            var comment = new Comment(request.UserId, request.Content);

            idea.Comments.Add(comment);

            // Persist the updated idea to the data store
            var updatedIdea = await _repository.UpdateAsync(idea);

            // Convert the updated idea to a response object
            return updatedIdea.ToResponse();
        }
        catch (Exception ex)
        {
            // Wrap any exceptions in a custom CommentUpdateException for consistent error handling
            throw new CommentUpdateException("An error occurred while processing the comment.", ex);
        }
    }
}
