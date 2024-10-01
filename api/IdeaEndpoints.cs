using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging;
using Microsoft.Azure.Functions.Worker;
using MediatR;
using Albury.Extensions;
using Albury.Ideas.Commands;
using Albury.Auth;
using Albury.Comments.Commands;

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
    /// The authentication service.
    /// </summary>
    private readonly IAuthService _authService;

    /// <summary>
    /// The logger.
    /// </summary>
    private readonly ILogger<IdeaEndpoints> _logger;

    /// <summary>
    /// Initializes a new instance of the <see cref="IdeaEndpoints"/> class.
    /// </summary>
    /// <param name="sender"></param>
    public IdeaEndpoints(ISender sender, ILogger<IdeaEndpoints> logger, IAuthService authService)
    {
        _sender = sender;
        _logger = logger;
        _authService = authService;
    }

    /// <summary>
    /// Function to handle requests to the ideas endpoint.
    /// </summary>
    /// <param name="req">Request object</param>
    /// <param name="log"></param>
    /// <returns>Result of executing the function.</returns>
    [Function("ideas")]
    public async Task<IActionResult> Run(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", "post", "put", "delete", Route = "ideas/{id:guid?}")] HttpRequest req,
        Guid? id)
    {
        var token = _authService.GetToken(req);
        var principal = await _authService.ValidateTokenAsync(token);
        var isAdmin = _authService.IsAdmin(principal);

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
                    if (!isAdmin)
                    {
                        return new UnauthorizedResult();
                    }
                    var command = await req.Deserialize<UpdateIdeaCommand>();
                    if (command is null)
                    {
                        return new BadRequestResult();
                    }
                    var result = await _sender.Send(command);
                    return new OkObjectResult(result);
                }
            case "DELETE":
                {
                    if (id is null)
                    {
                        return new BadRequestResult();
                    }

                    // Create and send the DeleteIdeaCommand
                    var command = new DeleteIdeaCommand(id.Value);
                    var success = await _sender.Send(command);

                    if (success)
                    {
                        return new NoContentResult(); // Return 204 No Content if successful
                    }
                    else
                    {
                        return new NotFoundResult(); // Return 404 Not Found if deletion fails
                    }
                }

            default:
                return new BadRequestResult();
        }
    }

    /// <summary>
    /// Function to handle requests for voting on an idea.
    /// </summary>
    /// <param name="req">The HTTP request containing the vote data.</param>
    /// <param name="log">Logger instance.</param>
    /// <param name="ideaId">The ID of the idea being voted on.</param>
    /// <returns>Result of processing the vote.</returns>
    [Function("voteOnIdea")]
    public async Task<IActionResult> Vote(
        [HttpTrigger(AuthorizationLevel.Anonymous, "post", Route = "ideas/{ideaId:guid}/vote")] HttpRequest req,
        Guid ideaId)
    {
        var token = _authService.GetToken(req);
        _ = await _authService.ValidateTokenAsync(token);

        var command = await req.Deserialize<VoteOnIdeaCommand>();
        if (command is null || command.IdeaId != ideaId)
        {
            return new BadRequestResult();
        }

        var result = await _sender.Send(command);
        return new OkObjectResult(result);
    }

    /// <summary>
    /// Function to handle requests for commenting on an idea.
    /// </summary>
    /// <param name="req">The HTTP request containing the comment data.</param>
    /// <param name="log">Logger instance.</param>
    /// <param name="ideaId">The ID of the idea being commented on.</param>
    /// <returns>Result of processing the comment.</returns>
    [Function("commentOnIdea")]
    public async Task<IActionResult> Comment(
        [HttpTrigger(AuthorizationLevel.Anonymous, "post", Route = "ideas/{ideaId:guid}/comment")] HttpRequest req,
        Guid ideaId)
    {
        var token = _authService.GetToken(req);
        _ = await _authService.ValidateTokenAsync(token);

        var command = await req.Deserialize<CommentOnIdeaCommand>();
        if (command is null || command.IdeaId != ideaId)
        {
            return new BadRequestResult();
        }

        var result = await _sender.Send(command);
        return new OkObjectResult(result);
    }

    /// <summary>
    /// Function to handle requests for deleting a comment on an idea.
    /// </summary>
    /// <param name="req">The HTTP request object.</param>
    /// <param name="ideaId">The ID of the idea associated with the comment.</param>
    /// <param name="commentId">The ID of the comment to delete.</param>
    /// <returns>Result of processing the delete request.</returns>
    [Function("deleteCommentOnIdea")]
    public async Task<IActionResult> DeleteCommentOnIdea(
        [HttpTrigger(AuthorizationLevel.Anonymous, "delete", Route = "ideas/{ideaId:guid}/comment/{commentId:guid}")] HttpRequest req,
        Guid ideaId,
        Guid commentId)
    {
        var token = _authService.GetToken(req);
        var principal = await _authService.ValidateTokenAsync(token);

        // Ensure the user has proper permissions (expand to check ownership if needed)
        if (!_authService.IsAdmin(principal))
        {
            return new UnauthorizedResult();
        }

        // Create and send the DeleteCommentOnIdeaCommand
        var command = new DeleteCommentOnIdeaCommand(ideaId, commentId);
        var success = await _sender.Send(command);

        if (success)
        {
            return new NoContentResult(); // 204 No Content if successfully deleted
        }
        else
        {
            return new NotFoundResult(); // 404 Not Found if the comment does not exist
        }
    }

    /// <summary>
    /// Function to handle requests for approving an idea.
    /// </summary>
    /// <param name="req">The HTTP request containing the approval data.</param>
    /// <param name="log">Logger instance.</param>
    /// <param name="ideaId">The ID of the idea being approved.</param>
    /// <returns>Result of processing the approval.</returns>
    [Function("approvalOfIdea")]
    public async Task<IActionResult> Approval(
        [HttpTrigger(AuthorizationLevel.Anonymous, "post", Route = "ideas/{ideaId:guid}/approval")] HttpRequest req,
        Guid ideaId)
    {
        var token = _authService.GetToken(req);
        _ = await _authService.ValidateTokenAsync(token);

        var command = await req.Deserialize<ApprovalOfIdeaCommand>();
        if (command is null || command.IdeaId != ideaId)
        {
            return new BadRequestResult();
        }

        var result = await _sender.Send(command);
        return new OkObjectResult(result);
    }
}