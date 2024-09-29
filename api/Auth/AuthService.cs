using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.IdentityModel.Tokens;
using Newtonsoft.Json.Linq;

namespace Albury.Auth
{
    /// <summary>
    /// This class provides methods for handling JWT token validation, 
    // user authentication, and extracting information from claims.
    // It includes functionality for fetching signing keys, validating tokens, extracting user information, 
    // and checking roles (e.g., if a user is an admin).
    /// </summary>
    public class AuthService : IAuthService
    {
        /// <summary>
        /// The HTTP client used for HTTP calls.
        /// </summary>
        private readonly HttpClient _httpClient;

        /// <summary>
        /// The metadata address used to retrieve OpenID Connect info.
        /// </summary>
        private readonly string _metadataAddress = "https://login.microsoftonline.com/0542565e-7cf0-4c31-ad35-72deec83b26c/v2.0/.well-known/openid-configuration";

        /// <summary>
        /// The issuer of the token.
        /// TODO: Update this to match Albury's issuer.
        /// </summary>
        private readonly string _issuer = "https://login.microsoftonline.com/0542565e-7cf0-4c31-ad35-72deec83b26c/v2.0";

        /// <summary>
        /// Initializes a new instance of the class.
        /// </summary>
        /// <param name="httpClient"></param>
        public AuthService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        /// <summary>
        /// Asynchronously retrieves the signing keys from the OpenID Connect metadata endpoint.
        /// These keys are used to validate JWT tokens.
        /// </summary>
        /// <returns>A collection of security keys used to validate tokens.</returns>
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

        /// <summary>
        /// Extracts the Bearer token from the HTTP request's Authorization header.
        /// Throws an exception if the Authorization header is missing or invalid.
        /// </summary>
        /// <param name="req">The incoming HTTP request.</param>
        /// <returns>The extracted Bearer token as a string.</returns>
        public string GetToken(HttpRequest req)
        {
            string authHeader = req.Headers["x-Authorization"].ToString() ?? string.Empty;
            if (string.IsNullOrEmpty(authHeader) || !authHeader.StartsWith("Bearer "))
            {
                throw new AuthException("Authorization header is missing or invalid.");
            }

            return authHeader["Bearer ".Length..].Trim();
        }

        /// <summary>
        /// Validates a JWT token using the configured token validation parameters, 
        /// such as issuer and signing keys.
        /// Throws an AuthException if validation fails.
        /// </summary>
        /// <param name="token">The JWT token to be validated.</param>
        /// <returns>The ClaimsPrincipal representing the validated token.</returns>
        public async Task<ClaimsPrincipal> ValidateTokenAsync(string token)
        {
            try
            {
                var tokenValidationParams = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = false,
                    ValidIssuer = _issuer,
                    IssuerSigningKeys = await GetSigningKeysAsync(),
                    ClockSkew = TimeSpan.FromMinutes(60),
                    ValidAlgorithms = new[] { SecurityAlgorithms.RsaSha256 }
                };

                var handler = new JwtSecurityTokenHandler();
                return handler.ValidateToken(token, tokenValidationParams, out SecurityToken validatedToken);
            }
            catch (Exception e)
            {
                throw new AuthException("Token validation failed.", e);
            }
        }

        /// <summary>
        /// Determines if the authenticated user has the "Innovation.Admin" role based on their claims.
        /// </summary>
        /// <param name="principal">The ClaimsPrincipal representing the authenticated user.</param>
        /// <returns>True if the user has the "Innovation.Admin" role, otherwise false.</returns>
        public bool IsAdmin(ClaimsPrincipal principal) =>
            principal.Claims.Any(c => c.Type == "http://schemas.microsoft.com/ws/2008/06/identity/claims/role" && c.Value == "Innovation.Admin");

        /// <summary>
        /// Extracts the user ID from the claims of the authenticated user.
        /// Throws an exception if the user ID is not found.
        /// </summary>
        /// <param name="principal">The ClaimsPrincipal representing the authenticated user.</param>
        /// <returns>The user ID as a GUID.</returns>
        public Guid GetUserId(ClaimsPrincipal principal) =>
            Guid.Parse(principal.Claims.FirstOrDefault(c => c.Type == "http://schemas.microsoft.com/identity/claims/objectidentifier")?.Value
                ?? throw new AuthException("User ID not found in claims."));
    }
}
