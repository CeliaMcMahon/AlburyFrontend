using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.IdentityModel.Tokens;

namespace Albury.Auth
{
    public interface IAuthService
    {
        Task<IEnumerable<SecurityKey>> GetSigningKeysAsync();
        string GetToken(HttpRequest req);
        Task<ClaimsPrincipal> ValidateTokenAsync(string token);
        bool IsAdmin(ClaimsPrincipal principal);
        Guid GetUserId(ClaimsPrincipal principal);
    }
}