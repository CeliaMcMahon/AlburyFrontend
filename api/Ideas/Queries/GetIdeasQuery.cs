using Albury.Ideas;
using MediatR;

public record GetIdeasQuery : IRequest<IEnumerable<IdeaResponse>>;