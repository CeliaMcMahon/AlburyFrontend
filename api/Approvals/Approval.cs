using System.Text.Json.Serialization;

/// <summary>
/// Represents the approval of an Idea.
/// </summary>
public class Approval
{
    public Guid Id { get; private set; }

    public bool IsApproved { get; set; }

    public Guid? UserId { get; set; }

    [JsonConstructor]
    public Approval(Guid id, bool isApproved, Guid? userId)
    {
        Id = id;
        IsApproved = isApproved;
        UserId = userId;
    }
}