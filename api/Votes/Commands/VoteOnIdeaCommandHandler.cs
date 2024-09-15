using Albury.Ideas;
using MediatR;

namespace Albury.Votes.Handlers;

/// <summary>
/// Handles the operation of casting or updating a vote on an existing idea.
/// This class implements IRequestHandler to process VoteOnIdeaCommand requests,
/// integrating with MediatR for command-query separation.
/// </summary>
public class VoteOnIdeaCommandHandler : IRequestHandler<VoteOnIdeaCommand, IdeaResponse>
{
    /// <summary>
    /// Repository for managing Idea entities in the data store.
    /// </summary>
    private readonly IIdeaRepository _repository;

    /// <summary>
    /// Initializes a new instance of the VoteOnIdeaCommandHandler class.
    /// </summary>
    /// <param name="repository">The IIdeaRepository used for data access operations.</param>
    public VoteOnIdeaCommandHandler(IIdeaRepository repository)
    {
        _repository = repository;
    }

    /// <summary>
    /// Handles the VoteOnIdeaCommand by retrieving the existing Idea entity,
    /// adding or updating a vote, and persisting the changes to the data store.
    /// </summary>
    /// <param name="request">The VoteOnIdeaCommand containing the vote data (IdeaId, UserId, and VoteStatus).</param>
    /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
    /// <returns>
    /// A Task representing the asynchronous operation, containing an IdeaResponse
    /// which represents the updated Idea with the new vote data.
    /// </returns>
    /// <exception cref="NotFoundException">
    /// Thrown when the idea with the specified Id is not found in the repository.
    /// </exception>
    /// <exception cref="VoteUpdateException">
    /// Thrown when an error occurs during the vote update process.
    /// The inner exception contains more details about the specific error.
    /// </exception>
    public async Task<IdeaResponse> Handle(VoteOnIdeaCommand request, CancellationToken cancellationToken)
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

        // Add or update the vote within the Idea
        try
        {
            // Check if the user has already voted
            var existingVote = idea.Votes.FirstOrDefault(v => v.UserId == request.UserId);

            if (existingVote != null)
            {
                // If the user already has a vote:
                // - If it's 1 (thumbs up) or -1 (thumbs down), reset it to 0.
                if (existingVote.VoteStatus == 1 || existingVote.VoteStatus == -1)
                {
                    existingVote.UpdateVoteStatus(0);
                }
                // If it's 0, update it to the requested vote status (1 or -1).
                else if (existingVote.VoteStatus == 0)
                {
                    existingVote.UpdateVoteStatus(request.VoteStatus);
                }
            }
            else
            {
                // Otherwise, create a new vote and add it to the idea
                var vote = new Vote(request.VoteStatus, request.UserId);
                idea.Votes.Add(vote);
            }

            // Persist the updated idea to the data store
            var updatedIdea = await _repository.UpdateAsync(idea);

            // Convert the updated idea to a response object
            return updatedIdea.ToResponse();
        }
        catch (Exception ex)
        {
            // Wrap any exceptions in a custom VoteUpdateException for consistent error handling
            throw new VoteUpdateException("An error occurred while processing the vote.", ex);
        }
    }
}
