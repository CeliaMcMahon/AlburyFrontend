using Albury.Clusters;
using MediatR;

namespace Albury.Ideas.Commands;

/// <summary>
/// Command handler to create an idea.
/// </summary>
public class CreateIdeaCommandHandler : IRequestHandler<CreateIdeaCommand, IdeaResponse>
{
    /// <summary>
    /// Idea repository, used to access Idea data.
    /// </summary>
    private readonly IIdeaRepository _repository;

    /// <summary>
    /// Constructor.
    /// </summary>
    /// <param name="repository"></param>
    public CreateIdeaCommandHandler(IIdeaRepository repository)
    {
        _repository = repository;
    }

    /// <summary>
    /// Handle the create idea command.
    /// </summary>
    /// <param name="command">Command to create the idea.</param>
    /// <param name="cancellationToken"></param>
    /// <returns>Idea response representing the created Idea.</returns>
    public async Task<IdeaResponse> Handle(CreateIdeaCommand command, CancellationToken cancellationToken)
    {
        var idea = new Idea(
            name: command.Name,
            description: command.Description,
            benefit: command.Benefit,
            ideatorClusterId: command.IdeatorClusterId,
            towards2050Ids: command.Towards2050Ids,
            successPillarIds: command.SuccessPillarIds,
            impactIds: command.ImpactIds
        );

        try
        {
            idea = await _repository.CreateAsync(idea);

            return idea.ToResponse();
        }
        catch (Exception ex)
        {
            throw new CreationException(ex.Message, ex);
        }

    }
}