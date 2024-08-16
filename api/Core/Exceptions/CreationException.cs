using System.Net;

/// <summary>
/// Creation exception. Thrown when a resource could not be created.
/// </summary>
public class CreationException : Exception, IBaseException
{
    public CreationException() : base("Resource could not be created.")
    {
    }

    public CreationException(string? message) : base(message)
    {
    }

    public CreationException(string? message, Exception? innerException) : base(message, innerException)
    {
    }

    public HttpStatusCode StatusCode => HttpStatusCode.BadRequest;
}