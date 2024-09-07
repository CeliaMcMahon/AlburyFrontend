using Albury.InnovationTypes;
using MediatR;

/// <summary>
/// Handles the retrieval of all innovationTypes in the Albury system.
/// This class implements IRequestHandler to process GetAllInnovationTypesQuery requests,
/// integrating with MediatR for query handling as part of the CQRS pattern.
/// </summary>
public class GetAllInnovationTypesQueryHandler : IRequestHandler<GetAllInnovationTypesQuery, IEnumerable<InnovationTypeResponse>>
{
    /// <summary>
    /// Repository for accessing InnovationType entities in the data store.
    /// </summary>
    private readonly IInnovationTypeRepository _innovationTypeRepository;

    /// <summary>
    /// Initializes a new instance of the GetAllInnovationTypesQueryHandler class.
    /// </summary>
    /// <param name="innovationTypeRepository">The IInnovationTypeRepository used for data access operations, injected via dependency injection.</param>
    public GetAllInnovationTypesQueryHandler(IInnovationTypeRepository innovationTypeRepository)
    {
        _innovationTypeRepository = innovationTypeRepository;
    }

    /// <summary>
    /// Handles the GetAllInnovationTypesQuery by retrieving all InnovationType entities from the repository
    /// and converting them to InnovationTypeResponse objects.
    /// </summary>
    /// <param name="request">The GetAllInnovationTypesQuery instance triggering this handler. In this case, it doesn't contain any parameters.</param>
    /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
    /// <returns>
    /// A Task that represents the asynchronous operation, containing an IEnumerable<InnovationTypeResponse>
    /// which represents all the InnovationTypes in the system.
    /// </returns>
    public async Task<IEnumerable<InnovationTypeResponse>> Handle(GetAllInnovationTypesQuery request, CancellationToken cancellationToken)
    {
        // Retrieve all innovationTypes from the repository
        var innovationTypes = await _innovationTypeRepository.GetAllAsync();
        
        // Convert each InnovationType entity to a InnovationTypeResponse
        return innovationTypes.Select(c => new InnovationTypeResponse(c.Id, c.Name, c.IsVisible));
    }
}