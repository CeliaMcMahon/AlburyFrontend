using Albury.SuccessPillars;
using MediatR;

/// <summary>
/// Handles the retrieval of a specific successPillar by its unique identifier in the Albury system.
/// This class implements IRequestHandler to process GetSuccessPillarByIdQuery requests,,
/// integrating with MediatR for query handling as part of the CQRS pattern.
/// </summary>
public class GetSuccessPillarByIdQueryHandler : IRequestHandler<GetSuccessPillarByIdQuery, SuccessPillarResponse>
{
    /// <summary>
    /// Repository for accessing SuccessPillar entities in the data store.
    /// </summary>
    private readonly ISuccessPillarRepository _successPillarRepository;

    /// <summary>
    /// Initializes a new instance of the GetSuccessPillarByIdQueryHandler class.
    /// </summary>
    /// <param name="successPillarRepository">The ISuccessPillarRepository used for data access operations, injected via dependency injection.</param>
    public GetSuccessPillarByIdQueryHandler(ISuccessPillarRepository successPillarRepository)
    {
        _successPillarRepository = successPillarRepository;
    }

    /// <summary>
    /// Handles the GetSuccessPillarByIdQuery by retrieving the specified SuccessPillar entity from the repository.
    /// </summary>
    /// <param name="request">The GetSuccessPillarByIdQuery containing the ID of the successPillar to retrieve.</param>
    /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
    /// <returns>
    /// A Task that represents the asynchronous operation, containing an SuccessPillarResponse
    /// which represents the retrieved SuccessPillar.
    /// </returns>
    /// <exception cref="NotFoundException">
    /// Thrown when the successPillar with the specified Id is not found in the repository.
    /// This exception wraps any underlying repository exceptions for consistent error handling.
    /// </exception>
    public async Task<SuccessPillarResponse> Handle(GetSuccessPillarByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            // Attempt to retrieve the successPillar from the repository
            var successPillar = await _successPillarRepository.GetByIdAsync(request.Id);

            // Convert the retrieved successPillar to a response object
            return successPillar.ToResponse();
        }
        catch (Exception ex)
        {
            // Wrap any exceptions in a NotFoundException for consistent error handling
            throw new NotFoundException($"SuccessPillar with id {request.Id} not found.", ex);
        }
    }
}