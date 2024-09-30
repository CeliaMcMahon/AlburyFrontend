using Microsoft.IdentityModel.Tokens;

namespace Albury.Auth;

public interface ISigningKeyService
{
    Task<IEnumerable<SecurityKey>> GetSigningKeysAsync();
}