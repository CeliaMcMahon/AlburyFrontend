using System.Security.Claims;
using Microsoft.AspNetCore.Http;

namespace Albury.Auth
{
    public interface IAuthService
    {
        string GetToken(HttpRequest req);
        Task<ClaimsPrincipal> ValidateTokenAsync(string token);
        bool IsAdmin(ClaimsPrincipal principal);
        Guid GetUserId(ClaimsPrincipal principal);
    }
}