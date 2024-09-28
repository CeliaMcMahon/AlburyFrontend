using MediatR;
using Microsoft.Extensions.Configuration.UserSecrets;

namespace Albury.Ideas.Commands;

/// <summary>
/// Handles the creation of a new idea in the Albury system.
/// This class implements IRequestHandler to process CreateIdeaCommand requests,
/// integrating with MediatR for command-query separation.
/// </summary>
public class CreateIdeaCommandHandler : IRequestHandler<CreateIdeaCommand, IdeaResponse>
{
    /// <summary>
    /// Repository for managing Idea entities in the data store.
    /// </summary>
    private readonly IIdeaRepository _repository;

    /// <summary>
    /// Initializes a new instance of the CreateIdeaCommandHandler class.
    /// </summary>
    /// <param name="repository">The IIdeaRepository used for data access operations.</param>
    public CreateIdeaCommandHandler(IIdeaRepository repository)
    {
        _repository = repository;
    }

    /// <summary>
    /// Handles the CreateIdeaCommand by creating a new Idea entity and persisting it to the data store.
    /// </summary>
    /// <param name="command">The CreateIdeaCommand containing the data for the new idea.</param>
    /// <param name="cancellationToken">A CancellationToken that can be used to cancel the operation if necessary.</param>
    /// <returns>
    /// A Task that represents the asynchronous operation, containing an IdeaResponse
    /// which represents the newly created Idea.
    /// </returns>
    /// <exception cref="CreationException">
    /// Thrown when an error occurs during the idea creation process.
    /// The inner exception contains more details about the specific error.
    /// </exception>
    public async Task<IdeaResponse> Handle(CreateIdeaCommand command, CancellationToken cancellationToken)
    {
        // Create a new Idea instance from the command data
        var idea = new Idea(
            name: command.Name,
            description: command.Description,
            benefit: command.Benefit,
            userId: command.UserId,
            ideatorClusterId: command.IdeatorClusterId,
            towards2050Ids: command.Towards2050Ids,
            successPillarIds: command.SuccessPillarIds,
            impactIds: command.ImpactIds
        );

        try
        {
            // Persist the new idea to the data store
            idea = await _repository.CreateAsync(idea);

            // Convert the persisted idea to a response object
            return idea.ToResponse();
        }
        catch (Exception ex)
        {
            // Wrap any exceptions in a CreationException for consistent error handling
            throw new CreationException("An error occurred while creating the idea.", ex);
        }
    }
}