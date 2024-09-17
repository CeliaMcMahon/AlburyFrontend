using Albury.Toward2050s;
using MediatR;

/// <summary>
/// Handles the retrieval of a specific toward2050 by its unique identifier in the Albury system.
/// This class implements IRequestHandler to process GetToward2050ByIdQuery requests,,
/// integrating with MediatR for query handling as part of the CQRS pattern.
/// </summary>
public class GetToward2050ByIdQueryHandler : IRequestHandler<GetToward2050ByIdQuery, Toward2050Response>
{
    /// <summary>
    /// Repository for accessing Toward2050 entities in the data store.
    /// </summary>
    private readonly IToward2050Repository _toward2050Repository;

    /// <summary>
    /// Initializes a new instance of the GetToward2050ByIdQueryHandler class.
    /// </summary>
    /// <param name="toward2050Repository">The IToward2050Repository used for data access operations, injected via dependency injection.</param>
    public GetToward2050ByIdQueryHandler(IToward2050Repository toward2050Repository)
    {
        _toward2050Repository = toward2050Repository;
    }

    /// <summary>
    /// Handles the GetToward2050ByIdQuery by retrieving the specified Toward2050 entity from the repository.
    /// </summary>
    /// <param name="request">The GetToward2050ByIdQuery containing the ID of the toward2050 to retrieve.</param>
    /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
    /// <returns>
    /// A Task that represents the asynchronous operation, containing an Toward2050Response
    /// which represents the retrieved Toward2050.
    /// </returns>
    /// <exception cref="NotFoundException">
    /// Thrown when the toward2050 with the specified Id is not found in the repository.
    /// This exception wraps any underlying repository exceptions for consistent error handling.
    /// </exception>
    public async Task<Toward2050Response> Handle(GetToward2050ByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            // Attempt to retrieve the toward2050 from the repository
            var toward2050 = await _toward2050Repository.GetByIdAsync(request.Id);

            // Convert the retrieved toward2050 to a response object
            return toward2050.ToResponse();
        }
        catch (Exception ex)
        {
            // Wrap any exceptions in a NotFoundException for consistent error handling
            throw new NotFoundException($"Toward2050 with id {request.Id} not found.", ex);
        }
    }
}