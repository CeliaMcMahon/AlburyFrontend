using System.Net;

namespace Albury.Comments;

/// <summary>
/// Custom exception thrown when an error occurs during comment processing.
/// </summary>
public class CommentUpdateException : Exception, IBaseException
{
    /// <summary>
    /// Initializes a new instance of the CommentUpdateException class with a specified error message.
    /// </summary>
    public CommentUpdateException(string message) : base(message) { }

    /// <summary>
    /// Initializes a new instance of the CommentUpdateException class with a specified error message and a reference to the inner exception.
    /// </summary>
    public CommentUpdateException(string message, Exception innerException) 
        : base(message, innerException) { }

    /// <summary>
    /// Gets the HTTP status code for the exception.
    /// </summary>
    public HttpStatusCode StatusCode => HttpStatusCode.BadRequest;
}
