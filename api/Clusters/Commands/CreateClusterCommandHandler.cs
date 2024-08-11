using Albury.Clusters;
using MediatR;

public class CreateClusterCommandHandler : IRequestHandler<CreateClusterCommand, ClusterResponse>
{
    private readonly IClusterRepository _repository;

    public CreateClusterCommandHandler(IClusterRepository repository)
    {
        _repository = repository;
    }

    public async Task<ClusterResponse> Handle(CreateClusterCommand request, CancellationToken cancellationToken)
    {
        var cluster = new Cluster(request.Name, request.IsActive);

        await _repository.CreateAsync(cluster);

        return cluster.ToResponse();
    }
}