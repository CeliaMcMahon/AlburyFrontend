using Albury.Ideas;
using MediatR;

public record UpdateIdeaCommand(
    Guid Id,
    string Name,
    string Description,
    string Benefit,
    string ProgressUpdate,
    string InnovationMetric,
    string KeyStakeholders,
    string StrategyAlignment,
    DateOnly? PanelDate,
    int InnovationScore,
    Guid AssignedClusterId
) : IRequest<IdeaResponse>;