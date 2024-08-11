using MediatR;

public class GetAllClustersQueryHandler : IRequestHandler<GetAllClustersQuery, IEnumerable<ClusterResponse>>
{
    private readonly IClusterRepository _clusterRepository;

    public GetAllClustersQueryHandler(IClusterRepository clusterRepository)
    {
        _clusterRepository = clusterRepository;
    }

    public async Task<IEnumerable<ClusterResponse>> Handle(GetAllClustersQuery request, CancellationToken cancellationToken)
    {
        var clusters = await _clusterRepository.GetAllAsync();
        return clusters.Select(c => new ClusterResponse(c.Id, c.Name, c.IsVisible));
    }
}