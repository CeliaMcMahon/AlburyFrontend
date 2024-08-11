using MediatR;

public class GetClusterByIdQueryHandler : IRequestHandler<GetClusterByIdQuery, ClusterResponse>
{
    private readonly IClusterRepository _clusterRepository;

    public GetClusterByIdQueryHandler(IClusterRepository clusterRepository)
    {
        _clusterRepository = clusterRepository;
    }

    public async Task<ClusterResponse> Handle(GetClusterByIdQuery request, CancellationToken cancellationToken)
    {
        var cluster = await _clusterRepository.GetAsync(request.Id);
        return new ClusterResponse(cluster.Id, cluster.Name, cluster.IsVisible);
    }
}