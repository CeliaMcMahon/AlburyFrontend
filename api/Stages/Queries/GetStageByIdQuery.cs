using MediatR;

public record GetStageByIdQuery(Guid Id) : IRequest<StageResponse>;