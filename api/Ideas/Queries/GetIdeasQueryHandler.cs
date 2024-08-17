using Albury.Ideas;
using MediatR;

/// <summary>
/// Handles the retrieval of all ideas in the Albury system.
/// This class implements IRequestHandler to process GetIdeasQuery requests,
/// integrating with MediatR for query handling as part of the CQRS pattern.
/// </summary>
public class GetIdeasQueryHandler : IRequestHandler<GetIdeasQuery, IEnumerable<IdeaResponse>>
{
    /// <summary>
    /// Repository for accessing Idea entities in the data store.
    /// </summary>
    private readonly IIdeaRepository _repository;

    /// <summary>
    /// Initializes a new instance of the GetIdeasQueryHandler class.
    /// </summary>
    /// <param name="repository">The IIdeaRepository used for data access operations, injected via dependency injection.</param>
    public GetIdeasQueryHandler(IIdeaRepository repository)
    {
        _repository = repository;
    }

    /// <summary>
    /// Handles the GetIdeasQuery by retrieving all Idea entities from the repository
    /// and converting them to IdeaResponse objects.
    /// </summary>
    /// <param name="request">The GetIdeasQuery instance triggering this handler. In this case, it doesn't contain any parameters.</param>
    /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
    /// <returns>
    /// A Task that represents the asynchronous operation, containing an IEnumerable<IdeaResponse>
    /// which represents all the Ideas in the system.
    /// </returns>
    public async Task<IEnumerable<IdeaResponse>> Handle(GetIdeasQuery request, CancellationToken cancellationToken)
    {
        // Retrieve all ideas from the repository
        var ideas = await _repository.GetAllAsync();

        // Convert each Idea entity to an IdeaResponse
        return ideas.Select(idea => idea.ToResponse());
    }
}