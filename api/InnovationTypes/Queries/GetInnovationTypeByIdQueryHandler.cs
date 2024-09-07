using Albury.InnovationTypes;
using MediatR;

/// <summary>
/// Handles the retrieval of a specific innovationType by its unique identifier in the Albury system.
/// This class implements IRequestHandler to process GetInnovationTypeByIdQuery requests,,
/// integrating with MediatR for query handling as part of the CQRS pattern.
/// </summary>
public class GetInnovationTypeByIdQueryHandler : IRequestHandler<GetInnovationTypeByIdQuery, InnovationTypeResponse>
{
    /// <summary>
    /// Repository for accessing InnovationType entities in the data store.
    /// </summary>
    private readonly IInnovationTypeRepository _innovationTypeRepository;

    /// <summary>
    /// Initializes a new instance of the GetInnovationTypeByIdQueryHandler class.
    /// </summary>
    /// <param name="innovationTypeRepository">The IInnovationTypeRepository used for data access operations, injected via dependency injection.</param>
    public GetInnovationTypeByIdQueryHandler(IInnovationTypeRepository innovationTypeRepository)
    {
        _innovationTypeRepository = innovationTypeRepository;
    }

    /// <summary>
    /// Handles the GetInnovationTypeByIdQuery by retrieving the specified InnovationType entity from the repository.
    /// </summary>
    /// <param name="request">The GetInnovationTypeByIdQuery containing the ID of the innovationType to retrieve.</param>
    /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
    /// <returns>
    /// A Task that represents the asynchronous operation, containing an InnovationTypeResponse
    /// which represents the retrieved InnovationType.
    /// </returns>
    /// <exception cref="NotFoundException">
    /// Thrown when the innovationType with the specified Id is not found in the repository.
    /// This exception wraps any underlying repository exceptions for consistent error handling.
    /// </exception>
    public async Task<InnovationTypeResponse> Handle(GetInnovationTypeByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            // Attempt to retrieve the innovationType from the repository
            var innovationType = await _innovationTypeRepository.GetByIdAsync(request.Id);

            // Convert the retrieved innovationType to a response object
            return innovationType.ToResponse();
        }
        catch (Exception ex)
        {
            // Wrap any exceptions in a NotFoundException for consistent error handling
            throw new NotFoundException($"InnovationType with id {request.Id} not found.", ex);
        }
    }
}