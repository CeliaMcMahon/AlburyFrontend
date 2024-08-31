using MediatR;

public record GetAllInnovationTypesQuery : IRequest<IEnumerable<InnovationTypeResponse>>;