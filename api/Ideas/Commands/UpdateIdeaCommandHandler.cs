using Albury.Ideas;
using MediatR;

public class UpdateIdeaCommandHandler : IRequestHandler<UpdateIdeaCommand, IdeaResponse>
{
    private readonly IIdeaRepository _repository;

    public UpdateIdeaCommandHandler(IIdeaRepository repository)
    {
        _repository = repository;
    }

    public async Task<IdeaResponse> Handle(UpdateIdeaCommand request, CancellationToken cancellationToken)
    {
        var idea = await _repository.GetAsync(request.Id);

        idea.Update(request.Name, request.Description, request.Benefit, request.ProgressUpdate, request.InnovationMetric, request.KeyStakeholders, request.StrategyAlignment, request.PanelDate, request.InnovationScore, request.AssignedClusterId);

        await _repository.UpdateAsync(idea);

        return idea.ToResponse();
    }
}