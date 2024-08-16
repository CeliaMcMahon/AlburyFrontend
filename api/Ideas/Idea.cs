using Albury.Clusters;
using Newtonsoft.Json;

namespace Albury.Ideas;

/// <summary>
/// Represents an idea.
/// </summary>
public class Idea : IResponseRepresentable<IdeaResponse>
{
    /// <summary>
    /// The unique identifier of the idea.
    /// </summary>
    [JsonProperty("id")]
    public Guid Id { get; private set; }

    /// <summary>
    /// The name of the idea.
    /// </summary>
    [JsonProperty("name")]
    public string Name { get; private set; }

    /// <summary>
    /// The description of the idea.
    /// </summary>
    [JsonProperty("description")]
    public string Description { get; private set; }

    /// <summary>
    /// The benefit of the idea.
    /// </summary>
    [JsonProperty("benefit")]
    public string Benefit { get; private set; }

    /// <summary>
    /// The progress update of the idea.
    /// </summary>
    [JsonProperty("progressUpdate")]
    public string ProgressUpdate { get; private set; }

    [JsonProperty("innovationMetric")]
    public string InnovationMetric { get; private set; }

    [JsonProperty("keyStakeholders")]
    public string KeyStakeholders { get; private set; }

    [JsonProperty("strategyAlignment")]
    public string StrategyAlignment { get; private set; }

    [JsonProperty("panelDate")]
    public DateOnly? PanelDate { get; private set; }

    [JsonProperty("createdDate")]
    public DateOnly CreatedDate { get; private set; }

    [JsonProperty("innovationScore")]
    public int InnovationScore { get; private set; }

    [JsonProperty("assignedCluster")]
    public Guid? AssignedClusterId { get; private set; }

    [JsonProperty("ideatorCluster")]
    public Guid? IdeatorClusterId { get; private set; }

    [JsonProperty("towards2050")]
    public List<Guid> Towards2050Ids { get; private set; }

    [JsonProperty("successPillarIds")]
    public List<Guid> SuccessPillarIds { get; private set; }

    [JsonProperty("impactIds")]
    public List<Guid> ImpactIds { get; private set; }

    [JsonProperty("approval")]
    public Approval Approval { get; private set; }

    [JsonProperty("votes")]
    public List<Vote> Votes { get; private set; }

    [JsonProperty("comments")]
    public List<Comment> Comments { get; private set; }

    [JsonProperty("userId")]
    public Guid? UserId { get; private set; }

    /// <summary>
    /// Creates a new instance of the Idea class. This constructor is used when creating a new idea.
    /// </summary>
    /// <param name="name"></param>
    /// <param name="description"></param>
    /// <param name="benefit"></param>
    /// <param name="progressUpdate"></param>
    /// <param name="innovationMetric"></param>
    /// <param name="keyStakeholders"></param>
    /// <param name="strategyAlignment"></param>
    /// <param name="panelDate"></param>
    /// <param name="assignedClusterId"></param>
    /// <param name="ideatorClusterId"></param>
    /// <param name="towards2050Ids"></param>
    /// <param name="successPillarIds"></param>
    /// <param name="impactIds"></param>
    public Idea(
        string name,
        string description,
        string benefit,
        string progressUpdate,
        string innovationMetric,
        string keyStakeholders,
        string strategyAlignment,
        DateOnly? panelDate,
        Guid? assignedClusterId,
        Guid? ideatorClusterId,
        List<Guid> towards2050Ids,
        List<Guid> successPillarIds,
        List<Guid> impactIds
    )
    {
        Id = Guid.NewGuid();
        Name = name;
        Description = description;
        Benefit = benefit;
        ProgressUpdate = progressUpdate;
        InnovationMetric = innovationMetric;
        KeyStakeholders = keyStakeholders;
        StrategyAlignment = strategyAlignment;
        PanelDate = panelDate;
        CreatedDate = DateOnly.FromDateTime(DateTime.UtcNow);
        InnovationScore = 0;
        AssignedClusterId = assignedClusterId;
        IdeatorClusterId = ideatorClusterId;
        Towards2050Ids = towards2050Ids;
        SuccessPillarIds = successPillarIds;
        ImpactIds = impactIds;
        Approval = new Approval();
        Votes = new List<Vote>();
        Comments = new List<Comment>();
        // TODO: Get the user id from the current user. Blocked until authentication is implemented.
        UserId = null;
    }

    /// <summary>
    /// Creates a new instance of the Idea class. Used when deserializing an idea from the DB.
    /// </summary>
    /// <param name="name">The name of the idea.</param>
    /// <param name="description">The description of the idea.</param>
    /// <param name="benefit">The benefit of the idea.</param>
    /// <param name="progressUpdate">The progress update of the idea.</param>
    /// <param name="innovationMetric">The innovation metric of the idea.</param>
    /// <param name="keyStakeholders">The key stakeholders of the idea.</param>
    /// <param name="strategyAlignment">The strategy alignment of the idea.</param>
    /// <param name="panelDate">The panel date of the idea.</param>
    /// <param name="innovationScore">The innovation score of the idea.</param>
    [JsonConstructor]
    public Idea(
        string name,
        string description,
        string benefit,
        string progressUpdate,
        string innovationMetric,
        string keyStakeholders,
        string strategyAlignment,
        DateOnly? panelDate,
        DateOnly createdDate,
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
        Id = Guid.NewGuid();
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
    /// <param name="name"></param>
    /// <param name="description"></param>
    /// <param name="benefit"></param>
    /// <param name="progressUpdate"></param>
    /// <param name="innovationMetric"></param>
    /// <param name="keyStakeholders"></param>
    /// <param name="strategyAlignment"></param>
    /// <param name="panelDate"></param>
    /// <param name="innovationScore"></param>
    /// <param name="assignedClusterId"></param>
    /// <returns></returns>
    public Idea Update(string name, string description, string benefit, string progressUpdate, string innovationMetric, string keyStakeholders, string strategyAlignment, DateOnly? panelDate, int innovationScore, Guid assignedClusterId)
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

        return this;
    }

    /// <summary>
    /// Converts the idea to a response.
    /// </summary>
    /// <returns>Idea converted into a response.</returns>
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
            Towards2050Ids,
            SuccessPillarIds,
            ImpactIds,
            Approval,
            Votes,
            Comments,
            UserId
        );
    }
}