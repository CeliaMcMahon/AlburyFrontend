using Microsoft.Azure.Functions.Worker;
using Microsoft.Azure.Functions.Worker.Middleware;
using Microsoft.Azure.Functions.Worker.Http;
using System.Net;
using System.Text.Json;
using Microsoft.Extensions.Logging;

namespace Albury.Middleware;

/// <summary>
/// Middleware to handle exceptions within the application.
/// </summary>
class ExceptionHandlingMiddleware : IFunctionsWorkerMiddleware
{
    private readonly ILogger<ExceptionHandlingMiddleware> _logger;

    public ExceptionHandlingMiddleware(ILogger<ExceptionHandlingMiddleware> logger)
    {
        _logger = logger;
    }

    /// <summary>
    /// Invokes the middleware.
    /// </summary>
    /// <param name="context">Context of the function execution</param>
    /// <returns></returns>
    public async Task Invoke(FunctionContext context, FunctionExecutionDelegate next)
    {
        try
        {
            await next(context);
        }
        catch (Exception ex)
        {
            var httpReqData = await context.GetHttpRequestDataAsync();
            _logger.LogError(ex, "An exception occurred during the request.");
            // If the request data is not null, create a response with the appropriate status code.
            // If it is null, we aren't in a HTTP function, which is unlikely to happen in this application.
            if (httpReqData is not null)
            {
                HttpResponseData response;

                // If the exception is an IBaseException, use its status code. Otherwise this is an unknown exception and return 500, representing
                // a server error.. 
                if (ex is IBaseException baseException)
                {
                    Console.WriteLine($"Exception status code: {baseException.StatusCode}");
                    response = httpReqData.CreateResponse(baseException.StatusCode);
                    await response.WriteStringAsync(JsonSerializer.Serialize(new ExceptionResponse(ex.Message)));
                }
                else
                {
                    response = httpReqData.CreateResponse(HttpStatusCode.InternalServerError);
                    await response.WriteStringAsync(JsonSerializer.Serialize(new ExceptionResponse(ex.Message)));
                }
            }
        }
    }
}
