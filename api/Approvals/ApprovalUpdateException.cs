using System.Net;

namespace Albury.Approvals;

/// <summary>
/// Custom exception thrown when an error occurs during approval processing.
/// </summary>
public class ApprovalUpdateException : Exception, IBaseException
{
    /// <summary>
    /// Initializes a new instance of the ApprovalUpdateException class with a specified error message.
    /// </summary>
    public ApprovalUpdateException(string message) : base(message) { }

    /// <summary>
    /// Initializes a new instance of the ApprovalUpdateException class with a specified error message and a reference to the inner exception.
    /// </summary>
    public ApprovalUpdateException(string message, Exception innerException)
        : base(message, innerException) { }

    /// <summary>
    /// Gets the HTTP status code for the exception.
    /// </summary>
    public HttpStatusCode StatusCode => HttpStatusCode.BadRequest;
}
