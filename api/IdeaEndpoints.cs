using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging;
using Microsoft.Azure.Functions.Worker;
using MediatR;
using Albury.Extensions;
using Albury.Ideas.Commands;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Newtonsoft.Json.Linq;

namespace Albury.Function;

/// <summary>
/// Endpoints for ideas.
/// </summary>
public class IdeaEndpoints
{
    private static async Task<IEnumerable<SecurityKey>> GetSigningKeysAsync()
    {
        string metadataAddress = "https://login.microsoftonline.com/0542565e-7cf0-4c31-ad35-72deec83b26c/v2.0/.well-known/openid-configuration"; // Replace {tenant-id}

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

    /// <summary>
    /// The sender.
    /// </summary>
    private readonly ISender _sender;

    /// <summary>
    /// Initializes a new instance of the <see cref="IdeaEndpoints"/> class.
    /// </summary>
    /// <param name="sender"></param>
    public IdeaEndpoints(ISender sender)
    {
        _sender = sender;
    }

    /// <summary>
    /// Function to handle requests to the ideas endpoint.
    /// </summary>
    /// <param name="req">Request object</param>
    /// <param name="log"></param>
    /// <returns>Result of executing the function.</returns>
    [Function("ideas")]
    public async Task<IActionResult> Run(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", "post", "put", Route = "ideas/{id:guid?}")] HttpRequest req,
        ILogger log, Guid? id)
    {
        string authHeader = req.Headers["Authorization"];
        if (string.IsNullOrEmpty(authHeader) || !authHeader.StartsWith("Bearer "))
        {
            return new UnauthorizedResult();
        }

        string token = authHeader["Bearer ".Length..].Trim();

        try
        {
            var tokenValidationParams = new TokenValidationParameters
            {
                ValidateIssuer = true,
                ValidateAudience = false,
                ValidIssuer = "https://login.microsoftonline.com/0542565e-7cf0-4c31-ad35-72deec83b26c/v2.0",
                IssuerSigningKeys = await GetSigningKeysAsync()
            };

            var handler = new JwtSecurityTokenHandler();
            ClaimsPrincipal principal = handler.ValidateToken(token, tokenValidationParams, out SecurityToken validatedToken);
            var userId = principal.Claims.FirstOrDefault(c => c.Type == "http://schemas.microsoft.com/identity/claims/objectidentifier")?.Value;
            foreach (var claim in principal.Claims)
            {
                Console.WriteLine($"{claim.Type}: {claim.Value}");
            }
            Console.WriteLine($"User ID: {userId}");
            return new OkObjectResult(userId);
        }
        catch (Exception ex)
        {
            Console.WriteLine(ex.Message);
            return new UnauthorizedResult();
        }

        switch (req.Method)
        {
            case "GET":
                {
                    if (id is not null)
                    {
                        var query = new GetIdeaByIdQuery(id.Value);
                        var result = await _sender.Send(query);
                        return new OkObjectResult(result);
                    }
                    else
                    {
                        var query = new GetIdeasQuery();
                        var result = await _sender.Send(query);
                        return new OkObjectResult(result);
                    }
                }
            case "POST":
                {
                    var command = await req.Deserialize<CreateIdeaCommand>();
                    if (command is null)
                    {
                        return new BadRequestResult();
                    }
                    var result = await _sender.Send(command);
                    return new OkObjectResult(result);
                }
            case "PUT":
                {
                    var command = await req.Deserialize<UpdateIdeaCommand>();
                    if (command is null)
                    {
                        return new BadRequestResult();
                    }
                    var result = await _sender.Send(command);
                    return new OkObjectResult(result);
                }
            default:
                return new BadRequestResult();
        }
    }

    /// <summary>
    /// Function to handle requests for voting on an idea.
    /// </summary>
    /// <param name="req">The HTTP request containing the vote data.</param>
    /// <param name="log">Logger instance.</param>
    /// <param name="ideaId">The ID of the idea being voted on.</param>
    /// <returns>Result of processing the vote.</returns>
    [Function("voteOnIdea")]
    public async Task<IActionResult> Vote(
        [HttpTrigger(AuthorizationLevel.Anonymous, "post", Route = "ideas/{ideaId:guid}/vote")] HttpRequest req,
        ILogger log, Guid ideaId)
    {
        var command = await req.Deserialize<VoteOnIdeaCommand>();
        if (command is null || command.IdeaId != ideaId)
        {
            return new BadRequestResult();
        }

        var result = await _sender.Send(command);
        return new OkObjectResult(result);
    }
}