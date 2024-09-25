using Newtonsoft.Json;

namespace Albury.Approvals
{
    /// <summary>
    /// Represents the approval of an Idea.
    /// </summary>
    public class Approval
    {
        [JsonProperty("id")]
        public Guid Id { get; private set; }

        /// <summary>
        /// ID of the user who approved the Idea.
        /// </summary>
        [JsonProperty("userId")]
        public Guid? UserId { get; private set; }

        /// <summary>
        /// Date the Idea was approved.
        /// </summary>
        [JsonProperty("approvalDate")]
        public DateOnly? ApprovalDate { get; private set; }

        /// <summary>
        /// Indicates whether the Idea is approved.
        /// </summary>
        [JsonProperty("isApproved")]
        public bool IsApproved { get; private set; }

        /// <summary>
        /// Constructor for Approval.
        /// </summary>
        /// <param name="userId">The ID of the user approving the idea</param>
        public Approval(Guid userId)
        {
            Id = Guid.NewGuid();  // New unique ID for the approval
            UserId = userId;      // User who approved the idea
            ApprovalDate = DateOnly.FromDateTime(DateTime.UtcNow); // Current date
            IsApproved = true;    // Set the approval status to true by default
        }

        /// <summary>
        /// JSON constructor for Approval.
        /// </summary>
        /// <param name="id"></param>
        /// <param name="userId"></param>
        /// <param name="approvalDate"></param>
        /// <param name="isApproved"></param>
        [JsonConstructor]
        public Approval(Guid id, Guid? userId, DateOnly? approvalDate, bool isApproved)
        {
            Id = id;
            UserId = userId;
            ApprovalDate = approvalDate;
            IsApproved = isApproved;
        }
    }
}