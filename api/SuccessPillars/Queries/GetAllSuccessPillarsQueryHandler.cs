using Albury.SuccessPillars;
using MediatR;

/// <summary>
/// Handles the retrieval of all successPillars in the Albury system.
/// This class implements IRequestHandler to process GetAllSuccessPillarsQuery requests,
/// integrating with MediatR for query handling as part of the CQRS pattern.
/// </summary>
public class GetAllSuccessPillarsQueryHandler : IRequestHandler<GetAllSuccessPillarsQuery, IEnumerable<SuccessPillarResponse>>
{
    /// <summary>
    /// Repository for accessing SuccessPillar entities in the data store.
    /// </summary>
    private readonly ISuccessPillarRepository _successPillarRepository;

    /// <summary>
    /// Initializes a new instance of the GetAllSuccessPillarsQueryHandler class.
    /// </summary>
    /// <param name="successPillarRepository">The ISuccessPillarRepository used for data access operations, injected via dependency injection.</param>
    public GetAllSuccessPillarsQueryHandler(ISuccessPillarRepository successPillarRepository)
    {
        _successPillarRepository = successPillarRepository;
    }

    /// <summary>
    /// Handles the GetAllSuccessPillarsQuery by retrieving all SuccessPillar entities from the repository
    /// and converting them to SuccessPillarResponse objects.
    /// </summary>
    /// <param name="request">The GetAllSuccessPillarsQuery instance triggering this handler. In this case, it doesn't contain any parameters.</param>
    /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
    /// <returns>
    /// A Task that represents the asynchronous operation, containing an IEnumerable<SuccessPillarResponse>
    /// which represents all the SuccessPillars in the system.
    /// </returns>
    public async Task<IEnumerable<SuccessPillarResponse>> Handle(GetAllSuccessPillarsQuery request, CancellationToken cancellationToken)
    {
        // Retrieve all successPillars from the repository
        var successPillars = await _successPillarRepository.GetAllAsync();
        
        // Convert each SuccessPillar entity to a SuccessPillarResponse
        return successPillars.Select(c => new SuccessPillarResponse(c.Id, c.Name, c.IsVisible));
    }
}