using MediatR;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Logging;

namespace Albury.Function
{
    public class StageEndpoints
    {
        private readonly ILogger<StageEndpoints> _logger;
        private readonly ISender _sender;

        public StageEndpoints(ILogger<StageEndpoints> logger, ISender sender)
        {
            _logger = logger;
            _sender = sender;
        }

        [Function("stages")]
        public async Task<IActionResult> Run([HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "stages/{id:guid?}")] HttpRequest req, Guid? id)
        {
            switch (req.Method)
            {
                case "GET":
                    {
                        if (id is not null)
                        {
                            var query = new GetStageByIdQuery(id.Value);
                            var result = await _sender.Send(query);
                            return new OkObjectResult(result);
                        }
                        else
                        {
                            var query = new GetAllStagesQuery();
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
