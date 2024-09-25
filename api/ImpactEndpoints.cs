using Albury.Auth;
using MediatR;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Logging;

namespace Albury.Function
{
  /// <summary>
  /// Endpoints for impacts.
  /// </summary>
  public class ImpactEndpoints
  {
    /// <summary>
    /// The logger.
    /// </summary>
    private readonly ILogger<ImpactEndpoints> _logger;

    /// <summary>
    /// The sender.
    /// </summary>
    private readonly ISender _sender;

    /// <summary>
    /// The authentication service.
    /// </summary>
    private readonly IAuthService _authService;

    /// <summary>
    /// Initializes a new instance of the <see cref="ImpactEndpoints"/> class.
    /// </summary>
    /// <param name="logger"></param>
    /// <param name="sender"></param>
    public ImpactEndpoints(ILogger<ImpactEndpoints> logger, ISender sender, IAuthService authService)
    {
      _logger = logger;
      _sender = sender;
      _authService = authService;
    }

    /// <summary>
    /// Function to handle requests to the impacts endpoint.
    /// </summary>
    /// <param name="req">Request object</param>
    /// <param name="id">The unique identifier of the impact to retrieve.</param>
    /// <returns>Result of executing the function.</returns>
    [Function("impacts")]
    public async Task<IActionResult> Run([HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "impacts/{id:guid?}")] HttpRequest req, Guid? id)
    {
      var token = _authService.GetToken(req);
            _ = await _authService.ValidateTokenAsync(token);

            switch (req.Method)
      {
        case "GET":
          {
            if (id is not null)
            {
              var query = new GetImpactByIdQuery(id.Value);
              var result = await _sender.Send(query);
              return new OkObjectResult(result);
            }
            else
            {
              var query = new GetAllImpactsQuery();
              var result = await _sender.Send(query);
              return new OkObjectResult(result);
            }
          }
        default:
          return new BadRequestResult();
      }
    }
  }
}