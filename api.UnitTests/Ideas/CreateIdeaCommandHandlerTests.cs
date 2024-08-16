using System;
using System.Threading;
using System.Threading.Tasks;
using Albury.Ideas.Commands;
using Moq;
using Xunit;

namespace Albury.Ideas.Tests.Commands
{
    public class CreateIdeaCommandHandlerTests
    {
        private readonly Mock<IIdeaRepository> _mockRepository;
        private readonly CreateIdeaCommandHandler _handler;

        public CreateIdeaCommandHandlerTests()
        {
            _mockRepository = new Mock<IIdeaRepository>();
            _handler = new CreateIdeaCommandHandler(_mockRepository.Object);
        }

        [Fact]
        public async Task Handle_ValidCommand_ReturnsIdeaResponse()
        {
            // Arrange
            var command = new CreateIdeaCommand
            (
                "Test Idea",
                "Test Description",
                "Test Benefit",
                "Test Progress",
                "Test Metric",
                "Test Stakeholders",
                "Test Alignment",
                DateOnly.MaxValue,
                Guid.NewGuid(),
                Guid.NewGuid(),
                new(),
                new(),
                new()
            );

            var createdIdea = new Idea(
                command.Name,
                command.Description,
                command.Benefit,
                command.ProgressUpdate,
                command.InnovationMetric,
                command.KeyStakeholders,
                command.StrategyAlignment,
                command.PanelDate,
                command.AssignedClusterId,
                command.IdeatorClusterId,
                command.Towards2050Ids,
                command.SuccessPillarIds,
                command.ImpactIds
            );

            _mockRepository.Setup(r => r.CreateAsync(It.IsAny<Idea>()))
                .ReturnsAsync(createdIdea);

            // Act
            var result = await _handler.Handle(command, CancellationToken.None);

            // Assert
            Assert.NotNull(result);
            Assert.IsType<IdeaResponse>(result);
            _mockRepository.Verify(r => r.CreateAsync(It.IsAny<Idea>()), Times.Once);
        }

        [Fact]
        public async Task Handle_RepositoryThrowsException_ThrowsCreationException()
        {
            // Arrange
            var command = new CreateIdeaCommand
            (
                "Test Idea",
                "Test Description",
                "Test Benefit",
                "Test Progress",
                "Test Metric",
                "Test Stakeholders",
                "Test Alignment",
                DateOnly.MaxValue,
                Guid.NewGuid(),
                Guid.NewGuid(),
                new(),
                new(),
                new()
            );

            _mockRepository.Setup(r => r.CreateAsync(It.IsAny<Idea>()))
                .ThrowsAsync(new Exception("Repository error"));

            // Act & Assert
            await Assert.ThrowsAsync<CreationException>(() =>
                _handler.Handle(command, CancellationToken.None));
        }
    }
}