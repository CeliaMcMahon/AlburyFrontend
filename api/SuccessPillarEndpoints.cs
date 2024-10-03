using Albury.Auth;
using MediatR;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Logging;

namespace Albury.Function
{
    /// <summary>
    /// Endpoints for successPillars.
    /// </summary>
    public class SuccessPillarEndpoints
    {
        /// <summary>
        /// The logger.
        /// </summary>
        private readonly ILogger<SuccessPillarEndpoints> _logger;

        /// <summary>
        /// The sender.
        /// </summary>
        private readonly ISender _sender;

        /// <summary>
        /// The authentication service.
        /// </summary>
        private readonly IAuthService _authService;

        /// <summary>
        /// Initializes a new instance of the <see cref="SuccessPillarEndpoints"/> class.
        /// </summary>
        /// <param name="logger"></param>
        /// <param name="sender"></param>
        public SuccessPillarEndpoints(ILogger<SuccessPillarEndpoints> logger, ISender sender, IAuthService authService)
        {
            _logger = logger;
            _sender = sender;
            _authService = authService;
        }

        /// <summary>
        /// Function to handle requests to the successPillars endpoint.
        /// </summary>
        /// <param name="req">Request object</param>
        /// <param name="id">The unique identifier of the successPillar to retrieve.</param>
        /// <returns>Result of executing the function.</returns>
        [Function("successPillars")]
        public async Task<IActionResult> Run([HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "successPillars/{id:guid?}")] HttpRequest req, Guid? id)
        {
            _logger.LogInformation("Processing request for SuccessPillar endpoint with method: {Method}", req.Method);

            var token = _authService.GetToken(req);
            _logger.LogInformation("Token extracted from request.");

            try
            {
                _ = await _authService.ValidateTokenAsync(token);
                _logger.LogInformation("Token validation successful.");

                switch (req.Method)
                {
                    case "GET":
                        _logger.LogInformation("Processing GET request.");

                        if (id is not null)
                        {
                            _logger.LogInformation("Fetching SuccessPillar with ID: {Id}", id.Value);
                            var query = new GetSuccessPillarByIdQuery(id.Value);
                            var result = await _sender.Send(query);
                            _logger.LogInformation("Successfully retrieved SuccessPillar with ID: {Id}", id.Value);
                            return new OkObjectResult(result);
                        }
                        else
                        {
                            _logger.LogInformation("Fetching all SuccessPillars.");
                            var query = new GetAllSuccessPillarsQuery();
                            var result = await _sender.Send(query);
                            _logger.LogInformation("Successfully retrieved all SuccessPillars.");
                            return new OkObjectResult(result);
                        }

                    default:
                        _logger.LogWarning("Unsupported HTTP method: {Method}", req.Method);
                        return new BadRequestResult();
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "An error occurred while processing the request for SuccessPillar.");
                return new StatusCodeResult(StatusCodes.Status500InternalServerError);
            }
        }
    }
}
