using Albury.Comments.Commands;
using Albury.Ideas;
using MediatR;

namespace Albury.Comments.Handlers
{
    /// <summary>
    /// Handles the operation of deleting a comment on an existing idea.
    /// </summary>
    public class DeleteCommentOnIdeaCommandHandler : IRequestHandler<DeleteCommentOnIdeaCommand, bool>
    {
        private readonly IIdeaRepository _repository;

        /// <summary>
        /// Initializes a new instance of the DeleteCommentOnIdeaCommandHandler class.
        /// </summary>
        /// <param name="repository">The repository used for accessing the idea and its comments.</param>
        public DeleteCommentOnIdeaCommandHandler(IIdeaRepository repository)
        {
            _repository = repository;
        }

        /// <summary>
        /// Handles the DeleteCommentOnIdeaCommand by retrieving the idea and deleting the comment.
        /// </summary>
        /// <param name="request">The DeleteCommentOnIdeaCommand containing the IdeaId and CommentId.</param>
        /// <param name="cancellationToken">Cancellation token for async operation.</param>
        /// <returns>True if the comment was deleted successfully, otherwise false.</returns>
        public async Task<bool> Handle(DeleteCommentOnIdeaCommand request, CancellationToken cancellationToken)
        {
            Idea idea;

            try
            {
                // Retrieve the existing idea from the repository
                idea = await _repository.GetByIdAsync(request.IdeaId);
                if (idea == null)
                {
                    throw new NotFoundException($"Idea with ID {request.IdeaId} not found.");
                }
            }
            catch (NotFoundException)
            {
                throw;
            }
            catch (Exception)
            {
                throw;
            }

            // Find and remove the comment
            var comment = idea.Comments.FirstOrDefault(c => c.Id == request.CommentId);
            if (comment == null)
            {
                throw new NotFoundException($"Comment with ID {request.CommentId} not found.");
            }

            idea.Comments.Remove(comment);

            // Persist the updated idea to the data store
            try
            {
                await _repository.UpdateAsync(idea);
                return true;
            }
            catch (Exception ex)
            {
                throw new CommentUpdateException("An error occurred while deleting the comment.", ex);
            }
        }
    }
}
