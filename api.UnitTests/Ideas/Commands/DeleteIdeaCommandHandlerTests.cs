using Moq;

namespace Albury.Ideas.Tests.Commands
{
    public class DeleteIdeaCommandHandlerTests
    {
        private readonly Mock<IIdeaRepository> _mockRepository;
        private readonly DeleteIdeaCommandHandler _handler;

        public DeleteIdeaCommandHandlerTests()
        {
            _mockRepository = new Mock<IIdeaRepository>();
            _handler = new DeleteIdeaCommandHandler(_mockRepository.Object);
        }

        [Fact]
        public async Task Handle_ValidCommand_DeletesIdeaAndReturnsTrue()
        {
            // Arrange
            var ideaId = Guid.NewGuid();
            var command = new DeleteIdeaCommand(ideaId);

            // Provide valid constructor parameters for Idea object
            var existingIdea = new Idea(
                name: "Sample Idea",
                description: "Sample Description",
                benefit: "Sample Benefit",
                userId: Guid.NewGuid(),
                ideatorClusterId: Guid.NewGuid(),
                towards2050Ids: new List<Guid> { Guid.NewGuid() },
                successPillarIds: new List<Guid> { Guid.NewGuid() },
                impactIds: new List<Guid> { Guid.NewGuid() }
            );

            // Simulate successful retrieval and deletion of an idea
            _mockRepository.Setup(r => r.GetByIdAsync(ideaId)).ReturnsAsync(existingIdea);
            _mockRepository.Setup(r => r.DeleteAsync(ideaId)).Returns(Task.FromResult(true));

            // Act
            var result = await _handler.Handle(command, CancellationToken.None);

            // Assert
            Assert.True(result);
            _mockRepository.Verify(r => r.GetByIdAsync(ideaId), Times.Once);
            _mockRepository.Verify(r => r.DeleteAsync(ideaId), Times.Once);
        }

        [Fact]
        public async Task Handle_IdeaNotFound_ThrowsNotFoundException()
        {
            // Arrange
            var ideaId = Guid.NewGuid();
            var command = new DeleteIdeaCommand(ideaId);

            // Simulate idea not found in the repository
            _mockRepository.Setup(r => r.GetByIdAsync(ideaId)).ThrowsAsync(new NotFoundException("Idea not found."));

            // Act & Assert
            await Assert.ThrowsAsync<NotFoundException>(() =>
                _handler.Handle(command, CancellationToken.None));

            _mockRepository.Verify(r => r.GetByIdAsync(ideaId), Times.Once);
            _mockRepository.Verify(r => r.DeleteAsync(It.IsAny<Guid>()), Times.Never);
        }

        [Fact]
        public async Task Handle_DeleteFails_ThrowsDeleteException()
        {
            // Arrange
            var ideaId = Guid.NewGuid();
            var command = new DeleteIdeaCommand(ideaId);

            // Provide valid constructor parameters for Idea object
            var existingIdea = new Idea(
                name: "Sample Idea",
                description: "Sample Description",
                benefit: "Sample Benefit",
                userId: Guid.NewGuid(),
                ideatorClusterId: Guid.NewGuid(),
                towards2050Ids: new List<Guid> { Guid.NewGuid() },
                successPillarIds: new List<Guid> { Guid.NewGuid() },
                impactIds: new List<Guid> { Guid.NewGuid() }
            );

            // Simulate idea exists but deletion fails
            _mockRepository.Setup(r => r.GetByIdAsync(ideaId)).ReturnsAsync(existingIdea);
            _mockRepository.Setup(r => r.DeleteAsync(ideaId)).ThrowsAsync(new Exception("Delete failed"));

            // Act & Assert
            await Assert.ThrowsAsync<DeleteException>(() =>
                _handler.Handle(command, CancellationToken.None));

            _mockRepository.Verify(r => r.GetByIdAsync(ideaId), Times.Once);
            _mockRepository.Verify(r => r.DeleteAsync(ideaId), Times.Once);
        }
    }
}
