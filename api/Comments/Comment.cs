/// <summary>
/// Represents a comment on an Idea.
/// </summary>
public class Comment
{
    public Guid Id { get; private set; }

    /// <summary>
    /// Text content of the comment.
    /// </summary>
    public string Content { get; private set; } = string.Empty;

    /// <summary>
    /// ID of the user who created the comment.
    /// </summary>
    public Guid UserId { get; private set; }
}