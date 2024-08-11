using MediatR;

public record CreateClusterCommand(string Name, bool IsActive) : IRequest<ClusterResponse>;