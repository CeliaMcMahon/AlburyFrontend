using Newtonsoft.Json;

public class Vote
{
    [JsonProperty("id")]
    public Guid Id { get; private set; }
    [JsonProperty("voteStatus")]
    public int VoteStatus { get; private set; }
    [JsonProperty("ideaId")]
    public Guid IdeaId { get; private set; }
    [JsonProperty("userId")]
    public Guid? UserId { get; private set; }
}