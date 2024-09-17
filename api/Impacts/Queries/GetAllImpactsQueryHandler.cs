using Albury.Impacts;
using MediatR;

/// <summary>
/// Handles the retrieval of all impacts in the Albury system.
/// This class implements IRequestHandler to process GetAllImpactsQuery requests,
/// integrating with MediatR for query handling as part of the CQRS pattern.
/// </summary>
public class GetAllImpactsQueryHandler : IRequestHandler<GetAllImpactsQuery, IEnumerable<ImpactResponse>>
{
  /// <summary>
  /// Repository for accessing Impact entities in the data store.
  /// </summary>
  private readonly IImpactRepository _impactRepository;

  /// <summary>
  /// Initializes a new instance of the GetAllImpactsQueryHandler class.
  /// </summary>
  /// <param name="impactRepository">The IImpactRepository used for data access operations, injected via dependency injection.</param>
  public GetAllImpactsQueryHandler(IImpactRepository impactRepository)
  {
    _impactRepository = impactRepository;
  }

  /// <summary>
  /// Handles the GetAllImpactsQuery by retrieving all Impact entities from the repository
  /// and converting them to ImpactResponse objects.
  /// </summary>
  /// <param name="request">The GetAllImpactsQuery instance triggering this handler. In this case, it doesn't contain any parameters.</param>
  /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
  /// <returns>
  /// A Task that represents the asynchronous operation, containing an IEnumerable<ImpactResponse>
  /// which represents all the Impacts in the system.
  /// </returns>
  public async Task<IEnumerable<ImpactResponse>> Handle(GetAllImpactsQuery request, CancellationToken cancellationToken)
  {
    // Retrieve all impacts from the repository
    var impacts = await _impactRepository.GetAllAsync();

    // Convert each Impact entity to an ImpactResponse
    return impacts.Select(c => new ImpactResponse(c.Id, c.Name, c.IsVisible));
  }
}