using MediatR;

public record GetAllClustersQuery : IRequest<IEnumerable<ClusterResponse>>;