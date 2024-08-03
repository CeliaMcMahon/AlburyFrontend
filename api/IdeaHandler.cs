using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging;
using Microsoft.Azure.Functions.Worker;
using MediatR;

namespace Mederer.Function
{
    public class IdeaEndpoints
    {
        private readonly ISender _sender;

        public IdeaEndpoints(ISender sender)
        {
            _sender = sender;
        }

        [Function("ideas")]
        public async Task<IActionResult> Run(
            [HttpTrigger(AuthorizationLevel.Anonymous, "get", "post")] HttpRequest req,
            ILogger log)
        {
            return new OkObjectResult("Hello from backend");
        }
    }
}
