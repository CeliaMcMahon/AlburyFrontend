using MediatR;

public record GetAllStagesQuery : IRequest<IEnumerable<StageResponse>>;