using MediatR;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Logging;

namespace Albury.Function
{
    public class Toward2050Endpoints
    {
        private readonly ILogger<Toward2050Endpoints> _logger;
        private readonly ISender _sender;

        public Toward2050Endpoints(ILogger<Toward2050Endpoints> logger, ISender sender)
        {
            _logger = logger;
            _sender = sender;
        }

        [Function("toward2050s")]
        public async Task<IActionResult> Run([HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "toward2050s/{id:guid?}")] HttpRequest req, Guid? id)
        {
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
