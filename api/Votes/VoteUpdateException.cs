using System.Net;

namespace Albury.Votes;

/// <summary>
/// Custom exception thrown when an error occurs during vote processing.
/// </summary>
public class VoteUpdateException : Exception, IBaseException
{
    /// <summary>
    /// Initializes a new instance of the VoteUpdateException class with a specified error message.
    /// </summary>
    public VoteUpdateException(string message) : base(message) { }

    /// <summary>
    /// Initializes a new instance of the VoteUpdateException class with a specified error message and a reference to the inner exception.
    /// </summary>
    public VoteUpdateException(string message, Exception innerException) 
        : base(message, innerException) { }

    /// <summary>
    /// Gets the HTTP status code for the exception.
    /// </summary>
    public HttpStatusCode StatusCode => HttpStatusCode.BadRequest;
}
