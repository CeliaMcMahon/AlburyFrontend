using Newtonsoft.Json;

namespace Albury.Comments;

/// <summary>
/// Represents a comment on an Idea.
/// </summary>
public class Comment
{

    [JsonProperty("id")]
    public Guid Id { get; private set; }

    /// <summary>
    /// Text content of the comment.
    /// </summary>
    [JsonProperty("content")]
    public string Content { get; private set; } = string.Empty;

    /// <summary>
    /// ID of the user who created the comment.
    /// </summary>
    [JsonProperty("userId")]
    public Guid? UserId { get; private set; }

    /// <summary>
    /// Datetime the comment was created.
    /// </summary>
    [JsonProperty("createdAt")]
    public DateTime CreatedAt { get; private set; }

    /// <summary>
    /// Default constructor for Comment.
    /// </summary>
    /// <param name="content">Content of the comment</param>
    /// <param name="userId">User ID of the user who left the comment</param>
    public Comment(string content, Guid userId)
    {
        Id = Guid.NewGuid();
        CreatedAt = DateTime.UtcNow;
        Content = content;
        UserId = userId;
    }

    /// <summary>
    /// JSON constructor for Comment.
    /// </summary>
    /// <param name="id"></param>
    /// <param name="content"></param>
    /// <param name="userId"></param>
    /// <param name="createdAt"></param>
    [JsonConstructor]
    public Comment(Guid id, string content, Guid? userId, DateTime createdAt)
    {
        Id = id;
        Content = content;
        UserId = userId;
        CreatedAt = createdAt;
    }
}