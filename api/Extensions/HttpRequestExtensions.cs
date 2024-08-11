using System.Text.Json;
using Microsoft.AspNetCore.Http;

namespace Albury.Extensions;

/// <summary>
/// Extension methods for HttpRequest.
/// </summary>
public static class HttpRequestExtensions
{
    /// <summary>
    /// Options for deserializing JSON. Property names are case-insensitive.
    /// </summary>
    private readonly static JsonSerializerOptions _options = new JsonSerializerOptions
    {
        PropertyNameCaseInsensitive = true
    };

    /// <summary>
    /// Deserializes the request body into the specified type. Returns null if the operation fails.
    /// </summary>
    /// <typeparam name="T">Type to deserialize the request body into.</typeparam>
    /// <param name="request">HttpRequest object.</param>
    /// <returns>Deserialized object of type T, or null if the operation fails.</returns>
    public static async Task<T?> Deserialize<T>(this HttpRequest request)
    {
        var json = await new StreamReader(request.Body).ReadToEndAsync();
        if (string.IsNullOrWhiteSpace(json))
        {
            return default;
        }
        return JsonSerializer.Deserialize<T>(json, _options);
    }
}