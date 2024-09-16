using MediatR;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Logging;

namespace Albury.Function
{
    public class ClusterEndpoints
    {
        private readonly ILogger<ClusterEndpoints> _logger;
        private readonly ISender _sender;

        public ClusterEndpoints(ILogger<ClusterEndpoints> logger, ISender sender)
        {
            _logger = logger;
            _sender = sender;
        }

        [Function("clusters")]
        public async Task<IActionResult> Run([HttpTrigger(AuthorizationLevel.Anonymous, "get", "post", Route = "clusters/{id:guid?}")] HttpRequest req, Guid? id)
        {
            switch (req.Method)
            {
                case "GET":
                    {
                        if (id is not null)
                        {
                            var query = new GetClusterByIdQuery(id.Value);
                            var result = await _sender.Send(query);
                            return new OkObjectResult(result);
                        }
                        else
                        {
                            var query = new GetAllClustersQuery();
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
