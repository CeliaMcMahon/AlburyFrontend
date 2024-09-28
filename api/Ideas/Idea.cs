using Albury.Approvals;
using Albury.Comments;
using Albury.Votes;
using Newtonsoft.Json;

namespace Albury.Ideas;

/// <summary>
/// Represents an idea.
/// </summary>
public class Idea : IResponseRepresentable<IdeaResponse>
{
    private readonly Guid DEFAULT_STAGE = Guid.Parse("6d129657-2a4c-473a-95cc-b44350d2863a");

    /// <summary>
    /// The unique identifier of the idea.
    /// </summary>
    [JsonProperty("id")]
    public Guid Id { get; private set; }

    /// <summary>
    /// The name or title of the idea.
    /// </summary>
    [JsonProperty("name")]
    public string Name { get; private set; }

    /// <summary>
    /// A detailed description of the idea.
    /// </summary>
    [JsonProperty("description")]
    public string Description { get; private set; }

    /// <summary>
    /// The potential benefits or positive outcomes of implementing this idea.
    /// </summary>
    [JsonProperty("benefit")]
    public string Benefit { get; private set; }

    /// <summary>
    /// Current status or progress update on the idea's implementation or development.
    /// </summary>
    [JsonProperty("progressUpdate")]
    public string ProgressUpdate { get; private set; }

    /// <summary>
    /// Metric used to measure the innovation impact of the idea.
    /// </summary>
    [JsonProperty("innovationMetric")]
    public string InnovationMetric { get; private set; }

    /// <summary>
    /// Key individuals or groups involved in or affected by the idea.
    /// </summary>
    [JsonProperty("keyStakeholders")]
    public string KeyStakeholders { get; private set; }

    /// <summary>
    /// How the idea aligns with the organization's strategy.
    /// </summary>
    [JsonProperty("strategyAlignment")]
    public string StrategyAlignment { get; private set; }

    /// <summary>
    /// The date when the idea is scheduled for panel review, if applicable.
    /// </summary>
    [JsonProperty("panelDate")]
    public DateOnly? PanelDate { get; private set; }

    /// <summary>
    /// The date when the idea was created.
    /// </summary>
    [JsonProperty("createdDate")]
    public DateTime CreatedDate { get; private set; }

    /// <summary>
    /// A numerical score representing the innovative value of the idea.
    /// </summary>
    [JsonProperty("innovationScore")]
    public int InnovationScore { get; private set; }

    /// <summary>
    /// The identifier of the cluster to which this idea is assigned, if any.
    /// </summary>
    [JsonProperty("assignedCluster")]
    public Guid? AssignedClusterId { get; private set; }

    /// <summary>
    /// The identifier of the cluster to which the ideator (idea creator) belongs.
    /// </summary>
    [JsonProperty("ideatorCluster")]
    public Guid? IdeatorClusterId { get; private set; }

    /// <summary>
    /// The current stage of the idea in its lifecycle.
    /// </summary>
    [JsonProperty("stageId")]
    public Guid? StageId { get; private set; }

    /// <summary>
    /// The type of innovation this idea represents.
    /// </summary>
    [JsonProperty("innovationTypeId")]
    public Guid? InnovationTypeId { get; private set; }

    /// <summary>
    /// List of identifiers representing the 2050 goals this idea contributes to.
    /// </summary>
    [JsonProperty("towards2050")]
    public List<Guid> Towards2050Ids { get; private set; }

    /// <summary>
    /// List of identifiers representing the success pillars this idea supports.
    /// </summary>
    [JsonProperty("successPillarIds")]
    public List<Guid> SuccessPillarIds { get; private set; }

    /// <summary>
    /// List of identifiers representing the areas of impact for this idea.
    /// </summary>
    [JsonProperty("impactIds")]
    public List<Guid> ImpactIds { get; private set; }

    /// <summary>
    /// The approval status and details for this idea.
    /// </summary>
    [JsonProperty("approval")]
    public Approval? Approval { get; set; }

    /// <summary>
    /// List of votes cast for this idea.
    /// </summary>
    [JsonProperty("votes")]
    public List<Vote> Votes { get; private set; }

    /// <summary>
    /// List of comments made on this idea.
    /// </summary>
    [JsonProperty("comments")]
    public List<Comment> Comments { get; private set; }

    /// <summary>
    /// The identifier of the user who created this idea.
    /// </summary>
    [JsonProperty("userId")]
    public Guid? UserId { get; private set; }

    /// <summary>
    /// Creates a new instance of the Idea class. This constructor is used when creating a new idea.
    /// </summary>
    /// <param name="name">The name of the idea.</param>
    /// <param name="description">A detailed description of the idea.</param>
    /// <param name="benefit">The potential benefits of implementing the idea.</param>
    /// <param name="userId">The id of the user creating the idea.</param>
    /// <param name="ideatorClusterId">The cluster ID of the idea creator.</param>
    /// <param name="towards2050Ids">List of 2050 goal IDs this idea contributes to.</param>
    /// <param name="successPillarIds">List of success pillar IDs this idea supports.</param>
    /// <param name="impactIds">List of impact area IDs for this idea.</param>
    public Idea(
        string name,
        string description,
        string benefit,
        Guid userId,
        Guid? ideatorClusterId,
        List<Guid> towards2050Ids,
        List<Guid> successPillarIds,
        List<Guid> impactIds
    )
    {
        // From user creating the idea.
        Id = Guid.NewGuid();
        Name = name;
        Description = description;
        Benefit = benefit;
        CreatedDate = DateTime.Now;
        IdeatorClusterId = ideatorClusterId;
        Towards2050Ids = towards2050Ids;
        SuccessPillarIds = successPillarIds;
        ImpactIds = impactIds;
        UserId = userId;

        // Defaults for a new Idea.
        InnovationScore = 0;
        Approval = null;
        Votes = new List<Vote>();
        Comments = new List<Comment>();
        KeyStakeholders = "";
        StrategyAlignment = "";
        PanelDate = null;
        AssignedClusterId = null;
        StageId = DEFAULT_STAGE;
        InnovationTypeId = null;
        ProgressUpdate = "";
        InnovationMetric = "";
    }

    /// <summary>
    /// Creates a new instance of the Idea class. Used when deserializing an idea from the database.
    /// </summary>
    /// <param name="id">The unique identifier of the idea.</param>
    /// <param name="name">The name of the idea.</param>
    /// <param name="description">The description of the idea.</param>
    /// <param name="benefit">The benefit of the idea.</param>
    /// <param name="progressUpdate">The progress update of the idea.</param>
    /// <param name="innovationMetric">The innovation metric of the idea.</param>
    /// <param name="keyStakeholders">The key stakeholders of the idea.</param>
    /// <param name="strategyAlignment">The strategy alignment of the idea.</param>
    /// <param name="panelDate">The panel date of the idea.</param>
    /// <param name="createdDate">The creation date of the idea.</param>
    /// <param name="innovationScore">The innovation score of the idea.</param>
    /// <param name="assignedClusterId">The assigned cluster ID of the idea.</param>
    /// <param name="ideatorClusterId">The ideator's cluster ID.</param>
    /// <param name="towards2050Ids">List of 2050 goal IDs this idea contributes to.</param>
    /// <param name="successPillarIds">List of success pillar IDs this idea supports.</param>
    /// <param name="impactIds">List of impact area IDs for this idea.</param>
    /// <param name="approval">The approval status of the idea.</param>
    /// <param name="votes">The list of votes for the idea.</param>
    /// <param name="comments">The list of comments on the idea.</param>
    [JsonConstructor]
    public Idea(
        Guid id,
        string name,
        string description,
        string benefit,
        string progressUpdate,
        string innovationMetric,
        string keyStakeholders,
        string strategyAlignment,
        DateOnly? panelDate,
        DateTime createdDate,
        int innovationScore,
        Guid? assignedClusterId,
        Guid? ideatorClusterId,
        List<Guid> towards2050Ids,
        List<Guid> successPillarIds,
        List<Guid> impactIds,
        Approval approval,
        List<Vote> votes,
        List<Comment> comments
    )
    {
        Id = id;
        Name = name;
        Description = description;
        Benefit = benefit;
        ProgressUpdate = progressUpdate;
        InnovationMetric = innovationMetric;
        KeyStakeholders = keyStakeholders;
        StrategyAlignment = strategyAlignment;
        PanelDate = panelDate;
        CreatedDate = createdDate;
        InnovationScore = innovationScore;
        AssignedClusterId = assignedClusterId;
        IdeatorClusterId = ideatorClusterId;
        Towards2050Ids = towards2050Ids;
        SuccessPillarIds = successPillarIds;
        ImpactIds = impactIds;
        Approval = approval;
        Votes = votes;
        Comments = comments;
    }

    /// <summary>
    /// Updates the idea with new data.
    /// </summary>
    /// <param name="name">The updated name of the idea.</param>
    /// <param name="description">The updated description of the idea.</param>
    /// <param name="benefit">The updated benefit of the idea.</param>
    /// <param name="progressUpdate">The updated progress update of the idea.</param>
    /// <param name="innovationMetric">The updated innovation metric of the idea.</param>
    /// <param name="keyStakeholders">The updated key stakeholders of the idea.</param>
    /// <param name="strategyAlignment">The updated strategy alignment of the idea.</param>
    /// <param name="panelDate">The updated panel date of the idea.</param>
    /// <param name="innovationScore">The updated innovation score of the idea.</param>
    /// <param name="assignedClusterId">The updated assigned cluster ID of the idea.</param>
    /// <param name="ideatorClusterId">The updated ideator's cluster ID.</param>
    /// <param name="stageId">The updated stage ID of the idea.</param>
    /// <param name="innovationTypeId">The updated innovation type ID of the idea.</param>
    /// <param name="towards2050Ids">The updated list of 2050 goal IDs this idea contributes to.</param>
    /// <param name="successPillarIds">The updated list of success pillar IDs this idea supports.</param>
    /// <param name="impactIds">The updated list of impact area IDs for this idea.</param>
    /// <returns>The updated Idea instance.</returns>
    public Idea Update(
        string name,
        string description,
        string benefit,
        string progressUpdate,
        string innovationMetric,
        string keyStakeholders,
        string strategyAlignment,
        DateOnly? panelDate,
        int innovationScore,
        Guid? assignedClusterId,
        Guid? ideatorClusterId,
        Guid? stageId,
        Guid? innovationTypeId,
        List<Guid> towards2050Ids,
        List<Guid> successPillarIds,
        List<Guid> impactIds
    )
    {
        Name = name;
        Description = description;
        Benefit = benefit;
        ProgressUpdate = progressUpdate;
        InnovationMetric = innovationMetric;
        KeyStakeholders = keyStakeholders;
        StrategyAlignment = strategyAlignment;
        PanelDate = panelDate;
        InnovationScore = innovationScore;
        AssignedClusterId = assignedClusterId;
        IdeatorClusterId = ideatorClusterId;
        StageId = stageId;
        InnovationTypeId = innovationTypeId;
        Towards2050Ids = towards2050Ids;
        SuccessPillarIds = successPillarIds;
        ImpactIds = impactIds;

        return this;
    }

    /// <summary>
    /// Converts the idea to a response object suitable for API communication.
    /// </summary>
    /// <returns>An IdeaResponse object representing the current state of the Idea.</returns>
    public IdeaResponse ToResponse()
    {
        return new IdeaResponse(
            Id,
            Name,
            Description,
            Benefit,
            ProgressUpdate,
            InnovationMetric,
            KeyStakeholders,
            StrategyAlignment,
            PanelDate,
            CreatedDate,
            InnovationScore,
            AssignedClusterId,
            IdeatorClusterId,
            StageId,
            InnovationTypeId,
            Towards2050Ids,
            SuccessPillarIds,
            ImpactIds,
            Approval ?? null,
            Votes,
            Comments,
            UserId
        );
    }
}