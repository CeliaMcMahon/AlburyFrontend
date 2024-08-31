using MediatR;

public record GetSuccessPillarByIdQuery(Guid Id) : IRequest<SuccessPillarResponse>;