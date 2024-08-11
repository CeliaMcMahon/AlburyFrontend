using MediatR;

public record GetClusterByIdQuery(Guid Id) : IRequest<ClusterResponse>;