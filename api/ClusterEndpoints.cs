using Albury.Auth;
using MediatR;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Logging;

namespace Albury.Function
{
    /// <summary>
    /// Endpoints for clusters.
    /// </summary>
    public class ClusterEndpoints
    {
        /// <summary>
        /// The logger.
        /// </summary>
        private readonly ILogger<ClusterEndpoints> _logger;

        /// <summary>
        /// The sender.
        /// </summary>
        private readonly ISender _sender;

        /// <summary>
        /// The authentication service.
        /// </summary>
        private readonly IAuthService _authService;

        /// <summary>
        /// Initializes a new instance of the <see cref="ClusterEndpoints"/> class.
        /// </summary>
        /// <param name="logger"></param>
        /// <param name="sender"></param>
        public ClusterEndpoints(ILogger<ClusterEndpoints> logger, ISender sender, IAuthService authService)
        {
            _logger = logger;
            _sender = sender;
            _authService = authService;
        }

        /// <summary>
        /// Function to handle requests to the clusters endpoint.
        /// </summary>
        /// <param name="req">Request object</param>
        /// <param name="id">The unique identifier of the cluster to retrieve.</param>
        /// <returns>Result of executing the function.</returns>
        [Function("clusters")]
        public async Task<IActionResult> Run([HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "clusters/{id:guid?}")] HttpRequest req, Guid? id)
        {
            _logger.LogInformation("Processing request for Cluster endpoint with method: {Method}", req.Method);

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
                            _logger.LogInformation("Fetching Cluster with ID: {Id}", id.Value);
                            var query = new GetClusterByIdQuery(id.Value);
                            var result = await _sender.Send(query);
                            _logger.LogInformation("Successfully retrieved Cluster with ID: {Id}", id.Value);
                            return new OkObjectResult(result);
                        }
                        else
                        {
                            _logger.LogInformation("Fetching all Clusters.");
                            var query = new GetAllClustersQuery();
                            var result = await _sender.Send(query);
                            _logger.LogInformation("Successfully retrieved all Clusters.");
                            return new OkObjectResult(result);
                        }

                    default:
                        _logger.LogWarning("Unsupported HTTP method: {Method}", req.Method);
                        return new BadRequestResult();
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "An error occurred while processing the request for Cluster.");
                return new StatusCodeResult(StatusCodes.Status500InternalServerError);
            }
        }
    }
}
