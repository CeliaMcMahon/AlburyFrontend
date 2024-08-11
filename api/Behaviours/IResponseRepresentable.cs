/// <summary>
/// Interface for objects that can be represented as a response.
/// </summary>
/// <typeparam name="TResponse"></typeparam>
public interface IResponseRepresentable<TResponse>
{
    TResponse ToResponse();
}