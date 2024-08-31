using MediatR;

public record GetAllSuccessPillarsQuery : IRequest<IEnumerable<SuccessPillarResponse>>;