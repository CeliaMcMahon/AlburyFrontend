using Albury.Toward2050s;
using MediatR;

/// <summary>
/// Handles the retrieval of all toward2050s in the Albury system.
/// This class implements IRequestHandler to process GetAllToward2050sQuery requests,
/// integrating with MediatR for query handling as part of the CQRS pattern.
/// </summary>
public class GetAllToward2050sQueryHandler : IRequestHandler<GetAllToward2050sQuery, IEnumerable<Toward2050Response>>
{
    /// <summary>
    /// Repository for accessing Toward2050 entities in the data store.
    /// </summary>
    private readonly IToward2050Repository _toward2050Repository;

    /// <summary>
    /// Initializes a new instance of the GetAllToward2050sQueryHandler class.
    /// </summary>
    /// <param name="toward2050Repository">The IToward2050Repository used for data access operations, injected via dependency injection.</param>
    public GetAllToward2050sQueryHandler(IToward2050Repository toward2050Repository)
    {
        _toward2050Repository = toward2050Repository;
    }

    /// <summary>
    /// Handles the GetAllToward2050sQuery by retrieving all Toward2050 entities from the repository
    /// and converting them to Toward2050Response objects.
    /// </summary>
    /// <param name="request">The GetAllToward2050sQuery instance triggering this handler. In this case, it doesn't contain any parameters.</param>
    /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
    /// <returns>
    /// A Task that represents the asynchronous operation, containing an IEnumerable<Toward2050Response>
    /// which represents all the Toward2050s in the system.
    /// </returns>
    public async Task<IEnumerable<Toward2050Response>> Handle(GetAllToward2050sQuery request, CancellationToken cancellationToken)
    {
        // Retrieve all toward2050s from the repository
        var toward2050s = await _toward2050Repository.GetAllAsync();
        
        // Convert each Toward2050 entity to a Toward2050Response
        return toward2050s.Select(c => new Toward2050Response(c.Id, c.Name, c.IsVisible));
    }
}