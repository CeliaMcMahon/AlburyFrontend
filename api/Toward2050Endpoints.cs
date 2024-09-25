using Albury.Auth;
using MediatR;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Logging;

namespace Albury.Function
{
    /// <summary>
    /// Endpoints for toward2050s.
    /// </summary>
    public class Toward2050Endpoints
    {
        /// <summary>
        /// The logger.
        /// </summary>
        private readonly ILogger<Toward2050Endpoints> _logger;

        /// <summary>
        /// The sender.
        /// </summary>
        private readonly ISender _sender;

        /// <summary>
        /// The authentication service.
        /// </summary>
        private readonly IAuthService _authService;

        /// <summary>
        /// Initializes a new instance of the <see cref="Toward2050Endpoints"/> class.
        /// </summary>
        /// <param name="logger"></param>
        /// <param name="sender"></param>
        public Toward2050Endpoints(ILogger<Toward2050Endpoints> logger, ISender sender, IAuthService authService)
        {
            _logger = logger;
            _sender = sender;
            _authService = authService;
        }

        /// <summary>
        /// Function to handle requests to the toward2050s endpoint.
        /// </summary>
        /// <param name="req">Request object</param>
        /// <param name="id">The unique identifier of the toward2050 to retrieve.</param>
        /// <returns>Result of executing the function.</returns>
        [Function("toward2050s")]
        public async Task<IActionResult> Run([HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "toward2050s/{id:guid?}")] HttpRequest req, Guid? id)
        {
            var token = _authService.GetToken(req);
            var principal = await _authService.ValidateTokenAsync(token);

            switch (req.Method)
            {
                case "GET":
                    {
                        if (id is not null)
                        {
                            var query = new GetToward2050ByIdQuery(id.Value);
                            var result = await _sender.Send(query);
                            return new OkObjectResult(result);
                        }
                        else
                        {
                            var query = new GetAllToward2050sQuery();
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
