using Albury.Approvals;
using Albury.Comments;
using Albury.Votes;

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
    Guid? AssignedClusterId,
    Guid? IdeatorClusterId,
    Guid? StageId,
    Guid? InnovationTypeId,
    List<Guid> Towards2050Ids,
    List<Guid> SuccessPillarIds,
    List<Guid> ImpactIds,
    Approval? Approval,
    List<Vote> Votes,
    List<Comment> Comments,
    Guid? UserId
);