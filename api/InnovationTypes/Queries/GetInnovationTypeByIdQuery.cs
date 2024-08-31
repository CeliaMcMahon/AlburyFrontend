using MediatR;

public record GetInnovationTypeByIdQuery(Guid Id) : IRequest<InnovationTypeResponse>;