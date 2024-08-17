using Albury.Ideas;
using MediatR;

/// <summary>
/// Handles the retrieval of a specific idea by its unique identifier in the Albury system.
/// This class implements IRequestHandler to process GetIdeaByIdQuery requests,
/// integrating with MediatR for query handling as part of the CQRS pattern.
/// </summary>
public class GetIdeaByIdQueryHandler : IRequestHandler<GetIdeaByIdQuery, IdeaResponse>
{
    /// <summary>
    /// Repository for accessing Idea entities in the data store.
    /// </summary>
    private readonly IIdeaRepository _repository;

    /// <summary>
    /// Initializes a new instance of the GetIdeaByIdQueryHandler class.
    /// </summary>
    /// <param name="repository">The IIdeaRepository used for data access operations, injected via dependency injection.</param>
    public GetIdeaByIdQueryHandler(IIdeaRepository repository)
    {
        _repository = repository;
    }

    /// <summary>
    /// Handles the GetIdeaByIdQuery by retrieving the specified Idea entity from the repository.
    /// </summary>
    /// <param name="request">The GetIdeaByIdQuery containing the ID of the idea to retrieve.</param>
    /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
    /// <returns>
    /// A Task that represents the asynchronous operation, containing an IdeaResponse
    /// which represents the retrieved Idea.
    /// </returns>
    /// <exception cref="NotFoundException">
    /// Thrown when the idea with the specified Id is not found in the repository.
    /// This exception wraps any underlying repository exceptions for consistent error handling.
    /// </exception>
    public async Task<IdeaResponse> Handle(GetIdeaByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            // Attempt to retrieve the idea from the repository
            var idea = await _repository.GetByIdAsync(request.IdeaId);

            // Convert the retrieved idea to a response object
            return idea.ToResponse();
        }
        catch (Exception ex)
        {
            // Wrap any exceptions in a NotFoundException for consistent error handling
            throw new NotFoundException($"Idea with id {request.IdeaId} not found.", ex);
        }
    }
}