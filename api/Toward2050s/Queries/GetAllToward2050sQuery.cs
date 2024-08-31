using MediatR;

public record GetAllToward2050sQuery : IRequest<IEnumerable<Toward2050Response>>;