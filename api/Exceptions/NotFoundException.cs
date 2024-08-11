using System.Net;

/// <summary>
/// Not found exception. Thrown when a resource is not found.
/// </summary>
public class NotFoundException : Exception, IBaseException
{
    public NotFoundException() : base("Resource not found.")
    {
    }

    public NotFoundException(string? message) : base(message)
    {
    }

    public NotFoundException(string? message, Exception? innerException) : base(message, innerException)
    {
    }

    public HttpStatusCode StatusCode => HttpStatusCode.NotFound;
}
