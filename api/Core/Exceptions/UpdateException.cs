using System.Net;

/// <summary>
/// Not found exception. Thrown when a resource is not found.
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
