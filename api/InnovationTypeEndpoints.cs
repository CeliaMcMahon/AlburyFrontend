using Albury.Auth;
using MediatR;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Logging;

namespace Albury.Function
{
    /// <summary>
    /// Endpoints for innovationTypes.
    /// </summary>
    public class InnovationTypeEndpoints
    {
        /// <summary>
        /// The logger.
        /// </summary>
        private readonly ILogger<InnovationTypeEndpoints> _logger;

        /// <summary>
        /// The sender.
        /// </summary>
        private readonly ISender _sender;

        /// <summary>
        /// The authentication service.
        /// </summary>
        private readonly IAuthService _authService;

        /// <summary>
        /// Initializes a new instance of the <see cref="InnovationTypeEndpoints"/> class.
        /// </summary>
        /// <param name="logger"></param>
        /// <param name="sender"></param>
        public InnovationTypeEndpoints(ILogger<InnovationTypeEndpoints> logger, ISender sender, IAuthService authService)
        {
            _logger = logger;
            _sender = sender;
            _authService = authService;
        }

        /// <summary>
        /// Function to handle requests to the innovationTypes endpoint.
        /// </summary>
        /// <param name="req">Request object</param>
        /// <param name="id">The unique identifier of the innovationType to retrieve.</param>
        /// <returns>Result of executing the function.</returns>
        [Function("innovationTypes")]
        public async Task<IActionResult> Run([HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "innovationTypes/{id:guid?}")] HttpRequest req, Guid? id)
        {
            var token = _authService.GetToken(req);
            var principal = await _authService.ValidateTokenAsync(token);

            switch (req.Method)
            {
                case "GET":
                    {
                        if (id is not null)
                        {
                            var query = new GetInnovationTypeByIdQuery(id.Value);
                            var result = await _sender.Send(query);
                            return new OkObjectResult(result);
                        }
                        else
                        {
                            var query = new GetAllInnovationTypesQuery();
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
