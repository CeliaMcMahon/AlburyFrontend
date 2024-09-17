using Albury.Ideas;
using MediatR;

/// <summary>
/// Represents a command to update an existing idea in the Albury system.
/// This command encapsulates all the modifiable properties of an idea,
/// allowing for updates. It implements IRequest<IdeaResponse>
/// to integrate with MediatR for processing.
/// </summary>
public record UpdateIdeaCommand(
    /// <summary>The unique identifier of the idea to be updated.</summary>
    Guid Id,

    /// <summary>The updated name or title of the idea.</summary>
    string Name,

    /// <summary>The updated detailed description of the idea.</summary>
    string Description,

    /// <summary>The updated potential benefits or positive outcomes of implementing this idea.</summary>
    string Benefit,

    /// <summary>The updated status or progress update on the idea's implementation or development.</summary>
    string ProgressUpdate,

    /// <summary>The updated metric used to measure the innovation impact of the idea.</summary>
    string InnovationMetric,

    /// <summary>The updated list of key individuals or groups involved in or affected by the idea.</summary>
    string KeyStakeholders,

    /// <summary>The updated description of how the idea aligns with the organization's strategy.</summary>
    string StrategyAlignment,

    /// <summary>The updated date when the idea is scheduled for panel review, if applicable.</summary>
    DateOnly? PanelDate,

    /// <summary>The updated numerical score representing the innovative value of the idea.</summary>
    int InnovationScore,

    /// <summary>The updated identifier of the cluster to which this idea is assigned, if any.</summary>
    Guid? AssignedClusterId,

    /// <summary>The updated identifier of the cluster to which the ideator (idea creator) belongs.</summary>
    Guid? IdeatorClusterId,

    /// <summary>The updated identifier representing the current stage of the idea in its lifecycle.</summary>
    Guid? StageId,

    /// <summary>The updated identifier representing the type of innovation this idea represents.</summary>
    Guid? InnovationTypeId,

    /// <summary>The updated list of identifiers representing the 2050 goals this idea contributes to.</summary>
    List<Guid> Towards2050Ids,

    /// <summary>The updated list of identifiers representing the success pillars this idea supports.</summary>
    List<Guid> SuccessPillarIds,

    /// <summary>The updated list of identifiers representing the areas of impact for this idea.</summary>
    List<Guid> ImpactIds
) : IRequest<IdeaResponse>;