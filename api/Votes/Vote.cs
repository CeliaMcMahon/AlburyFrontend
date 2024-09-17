using Newtonsoft.Json;

namespace Albury.Votes;

/// <summary>
/// Represents a vote on an Idea.
/// </summary>
public class Vote
{
    [JsonProperty("id")]
    public Guid Id { get; private set; }

    /// <summary>
    /// The vote status, where 1 represents upvote, 0 is neutral, and -1 is downvote.
    /// </summary>
    [JsonProperty("voteStatus")]
    public int VoteStatus { get; private set; }

    /// <summary>
    /// ID of the user who cast the vote.
    /// </summary>
    [JsonProperty("userId")]
    public Guid UserId { get; private set; }

    /// <summary>
    /// Constructor for creating a new Vote.
    /// </summary>
    /// <param name="voteStatus">The status of the vote for the user.
    /// (e.g., 1 for upvote, 0 for cancelled selection, -1 for downvote).</param>
    /// <param name="userId">ID of the user casting the vote.</param>
    public Vote(int voteStatus, Guid userId)
    {
        Id = Guid.NewGuid();  // Generate a new unique ID for the vote
        VoteStatus = voteStatus;
        UserId = userId;      // Ensure every vote has a UserId (no anonymous voting)
    }

    /// <summary>
    /// JSON constructor for Vote.
    /// </summary>
    /// <param name="id">Unique ID of the vote.</param>
    /// <param name="voteStatus">Vote status (1, 0, or -1).</param>
    /// <param name="userId">ID of the user who cast the vote.</param>
    [JsonConstructor]
    public Vote(Guid id, int voteStatus, Guid userId)
    {
        Id = id;
        VoteStatus = voteStatus;
        UserId = userId;
    }

    /// <summary>
    /// Updates the vote status for an existing vote.
    /// </summary>
    /// <param name="newVoteStatus">The new vote status (1, 0, or -1).</param>
    public void UpdateVoteStatus(int newVoteStatus)
    {
        VoteStatus = newVoteStatus;
    }
}
