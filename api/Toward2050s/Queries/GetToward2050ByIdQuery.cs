using MediatR;

public record GetToward2050ByIdQuery(Guid Id) : IRequest<Toward2050Response>;