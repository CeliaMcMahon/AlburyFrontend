using System.Net;

public class CreationException : Exception, IBaseException
{
    public CreationException(string? message) : base(message)
    {
    }

    public CreationException(string? message, Exception? innerException) : base(message, innerException)
    {
    }

    public HttpStatusCode StatusCode => throw new NotImplementedException();
}