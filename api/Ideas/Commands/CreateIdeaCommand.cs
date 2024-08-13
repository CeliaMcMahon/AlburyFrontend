using MediatR;

namespace Albury.Ideas.Commands;

/// <summary>
/// Command to create an idea.
/// </summary>
/// <param name="Name"></param>
/// <param name="Description"></param>
/// <param name="Benefit"></param>
/// <param name="ProgressUpdate"></param>
/// <param name="InnovationMetric"></param>
/// <param name="KeyStakeholders"></param>
/// <param name="StrategyAlignment"></param>
/// <param name="PanelDate"></param>
/// <param name="InnovationScore"></param>
public record CreateIdeaCommand(
    string Name,
    string Description,
    string Benefit,
    string ProgressUpdate,
    string InnovationMetric,
    string KeyStakeholders,
    string StrategyAlignment,
    DateOnly? PanelDate,
    int InnovationScore,
    Guid AssignedClusterId,
    Guid IdeatorClusterId,
    List<Guid> Towards2050Ids,
    List<Guid> SuccessPillarIds,
    List<Guid> ImpactIds
) : IRequest<IdeaResponse>;