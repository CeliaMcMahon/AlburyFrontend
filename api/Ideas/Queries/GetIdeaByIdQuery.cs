using Albury.Ideas;
using MediatR;

public record GetIdeaByIdQuery(Guid IdeaId) : IRequest<IdeaResponse>;