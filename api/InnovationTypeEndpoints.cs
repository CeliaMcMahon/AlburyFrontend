using MediatR;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Logging;

namespace Albury.Function
{
    public class InnovationTypeEndpoints
    {
        private readonly ILogger<InnovationTypeEndpoints> _logger;
        private readonly ISender _sender;

        public InnovationTypeEndpoints(ILogger<InnovationTypeEndpoints> logger, ISender sender)
        {
            _logger = logger;
            _sender = sender;
        }

        [Function("innovationTypes")]
        public async Task<IActionResult> Run([HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "innovationTypes/{id:guid?}")] HttpRequest req, Guid? id)
        {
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
