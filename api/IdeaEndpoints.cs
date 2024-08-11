using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging;
using Microsoft.Azure.Functions.Worker;
using MediatR;
using Albury.Extensions;
using Albury.Ideas.Commands;

namespace Albury.Function;

/// <summary>
/// Endpoints for ideas.
/// </summary>
public class IdeaEndpoints
{
    /// <summary>
    /// The sender.
    /// </summary>
    private readonly ISender _sender;

    /// <summary>
    /// Initializes a new instance of the <see cref="IdeaEndpoints"/> class.
    /// </summary>
    /// <param name="sender"></param>
    public IdeaEndpoints(ISender sender)
    {
        _sender = sender;
    }

    /// <summary>
    /// Function to handle requests to the ideas endpoint.
    /// </summary>
    /// <param name="req">Request object</param>
    /// <param name="log"></param>
    /// <returns>Result of executing the function.</returns>
    [Function("ideas")]
    public async Task<IActionResult> Run(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", "post", "put", Route = "ideas/{id:guid?}")] HttpRequest req,
        ILogger log, Guid? id)
    {
        switch (req.Method)
        {
            case "GET":
                {
                    if (id is not null)
                    {
                        var query = new GetIdeaByIdQuery(id.Value);
                        var result = await _sender.Send(query);
                        return new OkObjectResult(result);
                    }
                    else
                    {
                        var query = new GetIdeasQuery();
                        var result = await _sender.Send(query);
                        return new OkObjectResult(result);
                    }
                }
            case "POST":
                {
                    var command = await req.Deserialize<CreateIdeaCommand>();
                    if (command is null)
                    {
                        return new BadRequestResult();
                    }
                    var result = await _sender.Send(command);
                    return new OkObjectResult(result);
                }
            case "PUT":
                {
                    var command = await req.Deserialize<UpdateIdeaCommand>();
                    if (command is null)
                    {
                        return new BadRequestResult();
                    }
                    var result = await _sender.Send(command);
                    return new OkObjectResult(result);
                }
            default:
                return new BadRequestResult();
        }
    }
}