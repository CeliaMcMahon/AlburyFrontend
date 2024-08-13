using System.Net;

/// <summary>
/// Interface for exceptions. Custom exceptions should implement this interface and set an appropriate status code.
/// </summary>
interface IBaseException
{
    HttpStatusCode StatusCode { get; }
}