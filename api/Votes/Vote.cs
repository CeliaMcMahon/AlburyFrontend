public class Vote
{
    public Guid Id { get; private set; }
    public int VoteStatus { get; private set; }
    public Guid IdeaId { get; private set; }
    public Guid? UserId { get; private set; }
}