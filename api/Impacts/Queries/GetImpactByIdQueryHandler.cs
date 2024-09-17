using Albury.Impacts;
using MediatR;

/// <summary>
/// Handles the retieval of a specific impact by its unique identifier in the Albury system.
/// This class implements IRequestHandler to process GetImpactByIdQuery requests,
/// integrating with MediatR for query handling as part of the CQRS pattern.
/// </summary>
public class GetImpactByIdQueryHandler : IRequestHandler<GetImpactByIdQuery, ImpactResponse>
{
  /// <summary>
  /// Repository for accessing Impact entities in the data store.
  /// </summary>
  private readonly IImpactRepository _impactRepository;

  /// <summary>
  /// Initialises a new instance of the GetImpactByIdQueryHandler class.
  /// </summary>
  /// <param name="impactRepository">The IImpactRepository used for data access operations, injected via dependency injection.</param>
  public GetImpactByIdQueryHandler(IImpactRepository impactRepository)
  {
    _impactRepository = impactRepository;
  }

  /// <summary>
  /// Handles the GetImpactByIdQuery by retrieving the specified Impact entity from the repository.
  /// </summary>
  /// <param name="request">The GetImpactByIdQuery containing the ID of the impact to retireve.</oaram>
  /// <param name="cancellationToken">A CancellationToken that can be used to cancel the oepration if necessary.</param>
  /// <returns>
  /// A Task that represents the asynchronous operation, containing an Impact
  /// which represents the retrieved Impact.
  /// </returns>
  /// <exception cref="NotFoundException">
  /// Thrown when the impact with the specified Id is not found in the repository.
  /// This exception wraps any underlying repository exceptions for consistent error handling.
  /// </exception>
  public async Task<ImpactResponse> Handle(GetImpactByIdQuery request, CancellationToken cancellationToken)
  {
    try
    {
      // Attempt to retrieve the impact from the repository
      var impact = await _impactRepository.GetByIdAsync(request.Id);

      //Convert the retrieved impact to a response object
      return impact.ToResponse();
    }
    catch (Exception ex)
    {
      //Wrap any exceptions in a NotFoundException for consistent error handling
      throw new NotFoundException($"Impact with id {request.Id} not found.", ex);
    }
  }
}