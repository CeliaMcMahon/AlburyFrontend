using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.DependencyInjection;
using Albury.Ideas;
using Albury.Middleware;
using Microsoft.Azure.Cosmos;
using Albury.Auth;
using Microsoft.IdentityModel.Logging;

var host = new HostBuilder()
    .ConfigureFunctionsWebApplication(builder =>
    {
        builder.UseMiddleware<ExceptionHandlingMiddleware>();
    })
    .ConfigureServices((context, services) =>
    {
        var config = context.Configuration;
        var cosmosClient = new CosmosClient(config["COSMOS_ENDPOINT"], config["COSMOS_PRIMARY_KEY"]);

        IdentityModelEventSource.ShowPII = true;
        IdentityModelEventSource.LogCompleteSecurityArtifact = true;

        // Dependency Injection.
        services.AddApplicationInsightsTelemetryWorkerService();
        services.ConfigureFunctionsApplicationInsights();
        services.AddLogging();
        services.AddHttpClient();
        services.AddMediatR(cfg =>
        {
            cfg.RegisterServicesFromAssemblyContaining<Program>();
        });
        services.AddSingleton(cosmosClient);
        services.AddScoped<IIdeaRepository, CosmosIdeaRepository>();
        services.AddScoped<IClusterRepository, CosmosClusterRepository>();
        services.AddScoped<IToward2050Repository, CosmosToward2050Repository>();
        services.AddScoped<ISuccessPillarRepository, CosmosSuccessPillarRepository>();
        services.AddScoped<IInnovationTypeRepository, CosmosInnovationTypeRepository>();
        services.AddScoped<IStageRepository, CosmosStageRepository>();
        services.AddScoped<IImpactRepository, CosmosImpactRepository>();
        services.AddScoped<ISigningKeyService, SigningKeyService>();
        services.AddScoped<IAuthService, AuthService>();
    })
    .Build();

await host.RunAsync();
