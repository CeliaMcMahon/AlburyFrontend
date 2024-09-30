using Albury.Auth;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.IdentityModel.Tokens;
using Newtonsoft.Json.Linq;

namespace Albury.Auth;

public class SigningKeyService : ISigningKeyService
{
    private readonly HttpClient _httpClient;
    private readonly string _metadataAddress;
    private readonly MemoryCache _cache;
    private readonly TimeSpan _expiry = TimeSpan.FromHours(1);

    public SigningKeyService(HttpClient httpClient) 
    {
        _httpClient = httpClient;
        _metadataAddress = "https://login.microsoftonline.com/0542565e-7cf0-4c31-ad35-72deec83b26c/v2.0/.well-known/openid-configuration";
        _cache = new MemoryCache(new MemoryCacheOptions());
    }

    /// <summary>
    /// Asynchronously retrieves the signing keys from the OpenID Connect metadata endpoint.
    /// These keys are used to validate JWT tokens.
    /// </summary>
    /// <returns>A collection of security keys used to validate tokens.</returns>
    public async Task<IEnumerable<SecurityKey>> GetSigningKeysAsync()
    {
        // Check if the keys are already cached
        if (_cache.TryGetValue("SigningKeys", out IEnumerable<SecurityKey>? cachedKeys) && cachedKeys != null)
        {
            return cachedKeys;
        }

        try
        {
            var response = await _httpClient.GetAsync(_metadataAddress);
            response.EnsureSuccessStatusCode();

            var json = await response.Content.ReadAsStringAsync();
            var jwksUri = JObject.Parse(json)["jwks_uri"].ToString();

            var jwksResponse = await _httpClient.GetAsync(jwksUri);
            jwksResponse.EnsureSuccessStatusCode();

            var jwksJson = await jwksResponse.Content.ReadAsStringAsync();
            var keys = new JsonWebKeySet(jwksJson).Keys;

            _cache.Set("SigningKeys", keys, _expiry);

            return keys;
        }
        catch (Exception e)
        {
            throw new AuthException("Failed to get signing keys.", e);
        }
    }
}
