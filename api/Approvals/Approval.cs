using Newtonsoft.Json;

/// <summary>
/// Represents the approval of an Idea.
/// </summary>
public class Approval
{
    [JsonProperty("id")]
    public Guid Id { get; private set; }

    /// <summary>
    /// Whether the Idea is approved.
    /// </summary>
    [JsonProperty("isApproved")]
    public bool IsApproved { get; set; }

    /// <summary>
    /// ID of the user who approved the Idea.
    /// </summary>
    [JsonProperty("userId")]
    public Guid? UserId { get; set; }

    /// <summary>
    /// Date the Idea was approved.
    /// </summary>
    [JsonProperty()]
    public DateOnly? ApprovalDate { get; set; }

    /// <summary>
    /// Default constructor for Approval.
    /// </summary>
    public Approval()
    {
        Id = Guid.NewGuid();
        IsApproved = false;
        UserId = null;
        ApprovalDate = null;
    }

    /// <summary>
    /// JSON constructor for Approval.
    /// </summary>
    /// <param name="id"></param>
    /// <param name="isApproved"></param>
    /// <param name="userId"></param>
    /// <param name="approvalDate"></param>
    [JsonConstructor]
    public Approval(Guid id, bool isApproved, Guid? userId, DateOnly? approvalDate)
    {
        Id = id;
        IsApproved = isApproved;
        UserId = userId;
        ApprovalDate = approvalDate;
    }
}