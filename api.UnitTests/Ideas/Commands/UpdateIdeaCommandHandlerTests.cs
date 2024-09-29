using Moq;


namespace Albury.Ideas.Tests.Commands;
public class UpdateIdeaCommandHandlerTests
{
    private readonly Mock<IIdeaRepository> _mockRepository;
    private readonly UpdateIdeaCommandHandler _handler;

    public UpdateIdeaCommandHandlerTests()
    {
        _mockRepository = new Mock<IIdeaRepository>();
        _handler = new UpdateIdeaCommandHandler(_mockRepository.Object);
    }

    [Fact]
    public async Task Handle_ValidCommand_ReturnsUpdatedIdeaResponse()
    {
        // Arrange
        var ideaId = Guid.NewGuid();
        var command = new UpdateIdeaCommand
        (
            Id: ideaId,
            Name: "Updated Idea",
            Description: "Updated Description",
            Benefit: "Updated Benefit",
            ProgressUpdate: "Updated Progress",
            InnovationMetric: "Updated Metric",
            KeyStakeholders: "Updated Stakeholders",
            StrategyAlignment: "Updated Alignment",
            PanelDate: DateOnly.MaxValue,
            InnovationScore: 5,
            AssignedClusterId: Guid.NewGuid(),
            IdeatorClusterId: Guid.NewGuid(),
            StageId: Guid.NewGuid(),
            InnovationTypeId: Guid.NewGuid(),
            Towards2050Ids: new List<Guid> { Guid.NewGuid() },
            SuccessPillarIds: new List<Guid> { Guid.NewGuid() },
            ImpactIds: new List<Guid> { Guid.NewGuid() }
        );

        var existingIdea = new Idea(
            name: "Idea",
            description: "Description",
            benefit: "Benefit",
            userId: Guid.NewGuid(),
            ideatorClusterId: command.IdeatorClusterId!.Value,
            towards2050Ids: command.Towards2050Ids,
            successPillarIds: command.SuccessPillarIds,
            impactIds: command.ImpactIds
        );

        _mockRepository.Setup(r => r.GetByIdAsync(ideaId)).ReturnsAsync(existingIdea);
        _mockRepository.Setup(r => r.UpdateAsync(It.IsAny<Idea>())).Returns(Task.FromResult(existingIdea));

        // Act
        var result = await _handler.Handle(command, CancellationToken.None);

        // Assert
        Assert.NotNull(result);
        Assert.IsType<IdeaResponse>(result);
        _mockRepository.Verify(r => r.GetByIdAsync(ideaId), Times.Once);
        _mockRepository.Verify(r => r.UpdateAsync(It.IsAny<Idea>()), Times.Once);

        // Verify that the Idea.Update method was called with correct parameters
        // This assumes that the Idea class has a way to expose its updated properties
        Assert.Equal(command.Name, existingIdea.Name);
        Assert.Equal(command.Description, existingIdea.Description);
        Assert.Equal(command.Benefit, existingIdea.Benefit);
        Assert.Equal(command.ProgressUpdate, existingIdea.ProgressUpdate);
        Assert.Equal(command.InnovationMetric, existingIdea.InnovationMetric);
        Assert.Equal(command.KeyStakeholders, existingIdea.KeyStakeholders);
        Assert.Equal(command.StrategyAlignment, existingIdea.StrategyAlignment);
        Assert.Equal(command.PanelDate, existingIdea.PanelDate);
        Assert.Equal(command.InnovationScore, existingIdea.InnovationScore);
        Assert.Equal(command.AssignedClusterId, existingIdea.AssignedClusterId);
    }

    [Fact]
    public async Task Handle_IdeaNotFound_ThrowsNotFoundException()
    {
        // Arrange
        var ideaId = Guid.NewGuid();
        var command = new UpdateIdeaCommand
        (
            Id: ideaId,
            Name: "Updated Idea",
            Description: "Updated Description",
            Benefit: "Updated Benefit",
            ProgressUpdate: "Updated Progress",
            InnovationMetric: "Updated Metric",
            KeyStakeholders: "Updated Stakeholders",
            StrategyAlignment: "Updated Alignment",
            PanelDate: DateOnly.MaxValue,
            InnovationScore: 5,
            AssignedClusterId: Guid.NewGuid(),
            IdeatorClusterId: Guid.NewGuid(),
            StageId: Guid.NewGuid(),
            InnovationTypeId: Guid.NewGuid(),
            Towards2050Ids: new List<Guid> { Guid.NewGuid() },
            SuccessPillarIds: new List<Guid> { Guid.NewGuid() },
            ImpactIds: new List<Guid> { Guid.NewGuid() }
        );

        _mockRepository.Setup(r => r.GetByIdAsync(ideaId)).ThrowsAsync(new Exception("Not found"));

        // Act & Assert
        await Assert.ThrowsAsync<NotFoundException>(() =>
            _handler.Handle(command, CancellationToken.None));
    }

    [Fact]
    public async Task Handle_UpdateFails_ThrowsUpdateException()
    {
        // Arrange
        var ideaId = Guid.NewGuid();
        var command = new UpdateIdeaCommand
        (
            Id: ideaId,
            Name: "Updated Idea",
            Description: "Updated Description",
            Benefit: "Updated Benefit",
            ProgressUpdate: "Updated Progress",
            InnovationMetric: "Updated Metric",
            KeyStakeholders: "Updated Stakeholders",
            StrategyAlignment: "Updated Alignment",
            PanelDate: DateOnly.MaxValue,
            InnovationScore: 5,
            AssignedClusterId: Guid.NewGuid(),
            IdeatorClusterId: Guid.NewGuid(),
            StageId: Guid.NewGuid(),
            InnovationTypeId: Guid.NewGuid(),
            Towards2050Ids: new List<Guid> { Guid.NewGuid() },
            SuccessPillarIds: new List<Guid> { Guid.NewGuid() },
            ImpactIds: new List<Guid> { Guid.NewGuid() }
        );

        var existingIdea = new Idea(
        name: "Idea",
        description: "Description",
        benefit: "Benefit",
        userId: Guid.NewGuid(),
        ideatorClusterId: command.IdeatorClusterId!.Value,
        towards2050Ids: command.Towards2050Ids,
        successPillarIds: command.SuccessPillarIds,
        impactIds: command.ImpactIds
    );

        _mockRepository.Setup(r => r.GetByIdAsync(ideaId)).ReturnsAsync(existingIdea);
        _mockRepository.Setup(r => r.UpdateAsync(It.IsAny<Idea>())).ThrowsAsync(new Exception("Update failed"));

        // Act & Assert
        await Assert.ThrowsAsync<UpdateException>(() =>
            _handler.Handle(command, CancellationToken.None));
    }
}