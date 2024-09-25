using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.IdentityModel.Tokens;
using Newtonsoft.Json.Linq;

namespace Albury.Auth;
public static class Utils
{
    public static async Task<IEnumerable<SecurityKey>> GetSigningKeysAsync()
    {
        string metadataAddress = "https://login.microsoftonline.com/0542565e-7cf0-4c31-ad35-72deec83b26c/v2.0/.well-known/openid-configuration";

        var httpClient = new HttpClient();
        var response = await httpClient.GetAsync(metadataAddress);
        response.EnsureSuccessStatusCode();

        var json = await response.Content.ReadAsStringAsync();
        var jwksUri = JObject.Parse(json)["jwks_uri"].ToString();

        var jwksResponse = await httpClient.GetAsync(jwksUri);
        jwksResponse.EnsureSuccessStatusCode();

        var jwksJson = await jwksResponse.Content.ReadAsStringAsync();
        var keys = new JsonWebKeySet(jwksJson).Keys;

        return keys;
    }

    public static string GetToken(HttpRequest req)
    {
        string authHeader = req.Headers.Authorization.ToString() ?? string.Empty;
        if (string.IsNullOrEmpty(authHeader) || !authHeader.StartsWith("Bearer "))
        {
            throw new AuthException("Authorization header is missing or invalid.");
        }

        return authHeader["Bearer ".Length..].Trim();
    }

    public static ClaimsPrincipal ValidateToken(string token)
    {
        try
        {
            var tokenValidationParams = new TokenValidationParameters
            {
                ValidateIssuer = true,
                ValidateAudience = false,
                ValidIssuer = "https://login.microsoftonline.com/0542565e-7cf0-4c31-ad35-72deec83b26c/v2.0",
                IssuerSigningKeys = GetSigningKeysAsync().Result
            };

            var handler = new JwtSecurityTokenHandler();
            return handler.ValidateToken(token, tokenValidationParams, out SecurityToken validatedToken);
        }
        catch (Exception e)
        {
            throw new AuthException("Token validation failed.", e);
        }
    }

    public static bool IsAdmin(ClaimsPrincipal principal) =>
        principal.Claims.Where(c => c.Type == "http://schemas.microsoft.com/ws/2008/06/identity/claims/role" && c.Value == "Innovation.Admin")
        .Any();

    public static Guid GetUserId(ClaimsPrincipal principal) =>
        Guid.Parse(principal.Claims.FirstOrDefault(c => c.Type == "http://schemas.microsoft.com/identity/claims/objectidentifier")?.Value ?? throw new BadHttpRequestException("User ID not found in claims."));
}