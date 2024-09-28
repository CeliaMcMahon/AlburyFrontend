using MediatR;

namespace Albury.Ideas.Commands;

/// <summary>
/// Represents a command to create a new idea in the Albury system.
/// This command encapsulates all the necessary information to instantiate a new idea.
/// It implements IRequest<IdeaResponse> to integrate with MediatR for processing.
/// </summary>
/// <param name="Name">The name or title of the new idea.</param>
/// <param name="Description">A detailed description of the idea, explaining its concept and purpose.</param>
/// <param name="Benefit">The potential benefits or positive outcomes of implementing this idea.</param>
/// <param name="UserId">The idea of the user creating the idea.</param>
/// <param name="IdeatorClusterId">The unique identifier of the cluster to which the idea creator (ideator) belongs.</param>
/// <param name="Towards2050Ids">A list of unique identifiers representing the 2050 goals this idea contributes to.</param>
/// <param name="SuccessPillarIds">A list of unique identifiers representing the success pillars this idea supports.</param>
/// <param name="ImpactIds">A list of unique identifiers representing the areas of impact for this idea.</param>
public record CreateIdeaCommand(
    string Name,
    string Description,
    string Benefit,
    Guid UserId,
    Guid? IdeatorClusterId,
    List<Guid> Towards2050Ids,
    List<Guid> SuccessPillarIds,
    List<Guid> ImpactIds
) : IRequest<IdeaResponse>;