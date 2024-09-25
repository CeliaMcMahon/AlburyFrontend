using System.Net;

/// <summary>
/// Creation exception. Thrown when a resource could not be created.
/// </summary>
public class AuthException : Exception, IBaseException
{
    public AuthException() : base("An authentication error occurred.")
    {
    }

    public AuthException(string? message) : base(message)
    {
    }

    public AuthException(string? message, Exception? innerException) : base(message, innerException)
    {
    }

    public HttpStatusCode StatusCode => HttpStatusCode.Unauthorized;
}