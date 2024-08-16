using System.Net;

/// <summary>
/// Thrown when a resource could not be updated.
/// </summary>
public class UpdateException : Exception, IBaseException
{
    public UpdateException() : base("Resource could not be updated.")
    {
    }

    public UpdateException(string? message) : base(message)
    {
    }

    public UpdateException(string? message, Exception? innerException) : base(message, innerException)
    {
    }

    public HttpStatusCode StatusCode => HttpStatusCode.BadRequest;
}
