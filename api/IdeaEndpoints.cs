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
    /// <param name="id">Idea ID (optional)</param>
    /// <returns>Result of executing the function.</returns>
    [Function("ideas")]
    public async Task<IActionResult> Run(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", "post", "put", "delete", Route = "ideas/{id:guid?}")] HttpRequest req,
        Guid? id)
    {
        _logger.LogInformation("Started handling request for ideas endpoint with method {Method}", req.Method);

        var token = _authService.GetToken(req);
        var principal = await _authService.ValidateTokenAsync(token);
        var isAdmin = _authService.IsAdmin(principal);

        try
        {
            switch (req.Method)
            {
                case "GET":
                    _logger.LogInformation("Processing GET request for ideas.");
                    if (id is not null)
                    {
                        _logger.LogInformation("Fetching idea with ID: {IdeaId}", id.Value);
                        var query = new GetIdeaByIdQuery(id.Value);
                        var result = await _sender.Send(query);
                        return new OkObjectResult(result);
                    }
                    else
                    {
                        _logger.LogInformation("Fetching all ideas.");
                        var query = new GetIdeasQuery();
                        var result = await _sender.Send(query);
                        return new OkObjectResult(result);
                    }

                case "POST":
                    _logger.LogInformation("Processing POST request to create a new idea.");
                    var createCommand = await req.Deserialize<CreateIdeaCommand>();
                    if (createCommand is null)
                    {
                        _logger.LogWarning("POST request failed: invalid request body.");
                        return new BadRequestResult();
                    }
                    var createResult = await _sender.Send(createCommand);
                    _logger.LogInformation("Successfully created a new idea.");
                    return new OkObjectResult(createResult);

                case "PUT":
                    _logger.LogInformation("Processing PUT request to update an idea.");
                    if (!isAdmin)
                    {
                        _logger.LogWarning("Unauthorized PUT request.");
                        return new UnauthorizedResult();
                    }
                    var updateCommand = await req.Deserialize<UpdateIdeaCommand>();
                    if (updateCommand is null)
                    {
                        _logger.LogWarning("PUT request failed: invalid request body.");
                        return new BadRequestResult();
                    }
                    var updateResult = await _sender.Send(updateCommand);
                    _logger.LogInformation("Successfully updated idea.");
                    return new OkObjectResult(updateResult);

                case "DELETE":
                    _logger.LogInformation("Processing DELETE request for idea with ID: {IdeaId}", id);
                    if (id is null)
                    {
                        _logger.LogWarning("DELETE request failed: no ID provided.");
                        return new BadRequestResult();
                    }

                    var deleteCommand = new DeleteIdeaCommand(id.Value);
                    var deleteSuccess = await _sender.Send(deleteCommand);

                    if (deleteSuccess)
                    {
                        _logger.LogInformation("Successfully deleted idea with ID: {IdeaId}", id.Value);
                        return new NoContentResult();
                    }
                    else
                    {
                        _logger.LogWarning("Failed to delete idea with ID: {IdeaId}. Idea not found.", id.Value);
                        return new NotFoundResult();
                    }

                default:
                    _logger.LogWarning("Unsupported HTTP method: {Method}", req.Method);
                    return new BadRequestResult();
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error handling request for ideas endpoint.");
            return new StatusCodeResult(StatusCodes.Status500InternalServerError);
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
        _logger.LogInformation("Started handling vote request for idea ID: {IdeaId}", ideaId);

        try
        {
            var token = _authService.GetToken(req);
            await _authService.ValidateTokenAsync(token);

            var command = await req.Deserialize<VoteOnIdeaCommand>();
            if (command is null || command.IdeaId != ideaId)
            {
                _logger.LogWarning("Vote request failed: invalid request body or mismatched idea ID.");
                return new BadRequestResult();
            }

            var result = await _sender.Send(command);
            _logger.LogInformation("Successfully processed vote for idea ID: {IdeaId}", ideaId);
            return new OkObjectResult(result);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error handling vote request for idea ID: {IdeaId}", ideaId);
            return new StatusCodeResult(StatusCodes.Status500InternalServerError);
        }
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
        _logger.LogInformation("Started handling comment request for idea ID: {IdeaId}", ideaId);

        try
        {
            var token = _authService.GetToken(req);
            await _authService.ValidateTokenAsync(token);

            var command = await req.Deserialize<CommentOnIdeaCommand>();
            if (command is null || command.IdeaId != ideaId)
            {
                _logger.LogWarning("Comment request failed: invalid request body or mismatched idea ID.");
                return new BadRequestResult();
            }

            var result = await _sender.Send(command);
            _logger.LogInformation("Successfully processed comment for idea ID: {IdeaId}", ideaId);
            return new OkObjectResult(result);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error handling comment request for idea ID: {IdeaId}", ideaId);
            return new StatusCodeResult(StatusCodes.Status500InternalServerError);
        }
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
        _logger.LogInformation("Started handling delete comment request for idea ID: {IdeaId}, comment ID: {CommentId}", ideaId, commentId);

        try
        {
            var token = _authService.GetToken(req);
            var principal = await _authService.ValidateTokenAsync(token);

            if (!_authService.IsAdmin(principal))
            {
                _logger.LogWarning("Unauthorized delete comment request for comment ID: {CommentId}", commentId);
                return new UnauthorizedResult();
            }

            var command = new DeleteCommentOnIdeaCommand(ideaId, commentId);
            var success = await _sender.Send(command);

            if (success)
            {
                _logger.LogInformation("Successfully deleted comment with ID: {CommentId} for idea ID: {IdeaId}", commentId, ideaId);
                return new NoContentResult(); // 204 No Content if successfully deleted
            }
            else
            {
                _logger.LogWarning("Failed to delete comment with ID: {CommentId}. Comment not found.", commentId);
                return new NotFoundResult(); // 404 Not Found if the comment does not exist
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error handling delete comment request for idea ID: {IdeaId}, comment ID: {CommentId}", ideaId, commentId);
            return new StatusCodeResult(StatusCodes.Status500InternalServerError);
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
        _logger.LogInformation("Started handling approval request for idea ID: {IdeaId}", ideaId);

        try
        {
            var token = _authService.GetToken(req);
            await _authService.ValidateTokenAsync(token);

            var command = await req.Deserialize<ApprovalOfIdeaCommand>();
            if (command is null || command.IdeaId != ideaId)
            {
                _logger.LogWarning("Approval request failed: invalid request body or mismatched idea ID.");
                return new BadRequestResult();
            }

            var result = await _sender.Send(command);
            _logger.LogInformation("Successfully processed approval for idea ID: {IdeaId}", ideaId);
            return new OkObjectResult(result);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error handling approval request for idea ID: {IdeaId}", ideaId);
            return new StatusCodeResult(StatusCodes.Status500InternalServerError);
        }
    }
}
