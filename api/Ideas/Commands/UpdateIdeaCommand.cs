using Albury.Ideas;
using MediatR;

/// <summary>
/// Command to update an idea.
/// </summary>
/// <param name="Id">Id of idea to update.</param>
/// <param name="Name"></param>
/// <param name="Description"></param>
/// <param name="Benefit"></param>
/// <param name="ProgressUpdate"></param>
/// <param name="InnovationMetric"></param>
/// <param name="KeyStakeholders"></param>
/// <param name="StrategyAlignment"></param>
/// <param name="PanelDate"></param>
/// <param name="InnovationScore"></param>
/// <param name="AssignedClusterId"></param>
public record UpdateIdeaCommand(
    Guid Id,
    string Name,
    string Description,
    string Benefit,
    string ProgressUpdate,
    string InnovationMetric,
    string KeyStakeholders,
    string StrategyAlignment,
    DateOnly? PanelDate,
    int InnovationScore,
    Guid? AssignedClusterId,
    Guid? IdeatorClusterId,
    Guid? StageId,
    Guid? InnovationTypeId,
    List<Guid> Towards2050Ids,
    List<Guid> SuccessPillarIds,
    List<Guid> ImpactIds
) : IRequest<IdeaResponse>;