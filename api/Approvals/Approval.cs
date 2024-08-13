public class Approval
{
    public Guid Id { get; private set; }

    public bool IsApproved { get; set; }

    public Guid UserId { get; set; }
}