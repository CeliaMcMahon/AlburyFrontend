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
        Idea idea;

        try
        {
            idea = await _repository.GetAsync(request.Id);
        }
        catch (Exception ex)
        {
            throw new NotFoundException($"Idea with id {request.Id} not found.", ex);
        }

        try
        {
            idea.Update(
                request.Name,
                request.Description,
                request.Benefit,
                request.ProgressUpdate,
                request.InnovationMetric,
                request.KeyStakeholders,
                request.StrategyAlignment,
                request.PanelDate,
                request.InnovationScore,
                request.AssignedClusterId,
                request.IdeatorClusterId,
                request.StageId,
                request.InnovationTypeId,
                request.Towards2050Ids,
                request.SuccessPillarIds,
                request.ImpactIds
            );
            await _repository.UpdateAsync(idea);
            return idea.ToResponse();
        }
        catch (Exception ex)
        {
            throw new UpdateException(ex.Message, ex);
        }
    }
}