using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.IdentityModel.Tokens;
using Newtonsoft.Json.Linq;

namespace Albury.Auth
{
    public class AuthService : IAuthService
    {
        private readonly HttpClient _httpClient;
        private readonly string _metadataAddress = "https://login.microsoftonline.com/0542565e-7cf0-4c31-ad35-72deec83b26c/v2.0/.well-known/openid-configuration";
        private readonly string _issuer = "https://login.microsoftonline.com/0542565e-7cf0-4c31-ad35-72deec83b26c/v2.0";

        public AuthService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task<IEnumerable<SecurityKey>> GetSigningKeysAsync()
        {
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

                return keys;
            }
            catch (Exception e)
            {
                throw new AuthException("Failed to get signing keys.", e);
            }
        }

        public string GetToken(HttpRequest req)
        {
            string authHeader = req.Headers.Authorization.ToString() ?? string.Empty;
            if (string.IsNullOrEmpty(authHeader) || !authHeader.StartsWith("Bearer "))
            {
                throw new AuthException("Authorization header is missing or invalid.");
            }

            return authHeader["Bearer ".Length..].Trim();
        }

        public async Task<ClaimsPrincipal> ValidateTokenAsync(string token)
        {
            try
            {
                var tokenValidationParams = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = false,
                    ValidIssuer = _issuer,
                    IssuerSigningKeys = await GetSigningKeysAsync()
                };

                var handler = new JwtSecurityTokenHandler();
                return handler.ValidateToken(token, tokenValidationParams, out SecurityToken validatedToken);
            }
            catch (Exception e)
            {
                throw new AuthException("Token validation failed.", e);
            }
        }

        public bool IsAdmin(ClaimsPrincipal principal) =>
            principal.Claims.Any(c => c.Type == "http://schemas.microsoft.com/ws/2008/06/identity/claims/role" && c.Value == "Innovation.Admin");

        public Guid GetUserId(ClaimsPrincipal principal) =>
            Guid.Parse(principal.Claims.FirstOrDefault(c => c.Type == "http://schemas.microsoft.com/identity/claims/objectidentifier")?.Value
                ?? throw new AuthException("User ID not found in claims."));
    }
}
