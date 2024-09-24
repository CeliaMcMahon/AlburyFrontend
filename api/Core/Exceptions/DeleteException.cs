using System.Net;

/// <summary>
/// Thrown when a resource could not be deleted.
/// </summary>
public class DeleteException : Exception, IBaseException
{
    /// <summary>
    /// Initializes a new instance of the DeleteException class with a default message.
    /// </summary>
    public DeleteException() : base("Resource could not be deleted.")
    {
    }

    /// <summary>
    /// Initializes a new instance of the DeleteException class with a custom message.
    /// </summary>
    /// <param name="message">The custom error message.</param>
    public DeleteException(string? message) : base(message)
    {
    }

    /// <summary>
    /// Initializes a new instance of the DeleteException class with a custom message and inner exception.
    /// </summary>
    /// <param name="message">The custom error message.</param>
    /// <param name="innerException">The inner exception that caused the delete failure.</param>
    public DeleteException(string? message, Exception? innerException) : base(message, innerException)
    {
    }

    /// <summary>
    /// Gets the HTTP status code associated with the delete failure.
    /// </summary>
    public HttpStatusCode StatusCode => HttpStatusCode.BadRequest; // Adjust the status code as needed
}
