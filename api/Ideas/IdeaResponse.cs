namespace Albury.Ideas;

/// <summary>
/// Response representing an Idea.
/// </summary>
/// <param name="Id"></param>
/// <param name="Name"></param>
/// <param name="Description"></param>
/// <param name="Benefit"></param>
/// <param name="ProgressUpdate"></param>
/// <param name="InnovationMetric"></param>
/// <param name="KeyStakeholders"></param>
/// <param name="StrategyAlignment"></param>
/// <param name="PanelDate"></param>
/// <param name="CreatedDate"></param>
/// <param name="InnovationScore"></param>
public record IdeaResponse(
    Guid Id,
    string Name,
    string Description,
    string Benefit,
    string ProgressUpdate,
    string InnovationMetric,
    string KeyStakeholders,
    string StrategyAlignment,
    DateOnly? PanelDate,
    DateOnly CreatedDate,
    int InnovationScore,
    Guid? AssignedClusterId
);