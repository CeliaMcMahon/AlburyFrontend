using Moq;

namespace Albury.Stages.Tests.Queries
{
    public class GetStageByIdQueryHandlerTests
    {
        private readonly Mock<IStageRepository> _mockRepository;
        private readonly GetStageByIdQueryHandler _handler;

        public GetStageByIdQueryHandlerTests()
        {
            _mockRepository = new Mock<IStageRepository>();
            _handler = new GetStageByIdQueryHandler(_mockRepository.Object);
        }

        [Fact]
        public async Task Handle_ValidId_ReturnsStageResponse()
        {
            // Arrange
            var expectedStageId = Guid.NewGuid();
            var expectedStage = new Stage(expectedStageId, "Test Stage", "#EAEAEA", true);

            _mockRepository.Setup(r => r.GetByIdAsync(expectedStageId))
                .ReturnsAsync(expectedStage);

            // Act
            var result = await _handler.Handle(new GetStageByIdQuery(expectedStageId), CancellationToken.None);

            // Assert
            Assert.NotNull(result);
            Assert.Equal(expectedStageId, result.Id);
            Assert.Equal(expectedStage.Name, result.Name);
            _mockRepository.Verify(r => r.GetByIdAsync(expectedStageId), Times.Once);
        }

        [Fact]
        public async Task Handle_InvalidId_ThrowsNotFoundException()
        {
            // Arrange
            var invalidId = Guid.NewGuid();

            _mockRepository.Setup(r => r.GetByIdAsync(invalidId))
                .ThrowsAsync(new NotFoundException($"Stage with id {invalidId} not found."));

            var query = new GetStageByIdQuery(invalidId);

            // Act & Assert
            await Assert.ThrowsAsync<NotFoundException>(() =>
                _handler.Handle(query, CancellationToken.None));
            _mockRepository.Verify(r => r.GetByIdAsync(invalidId), Times.Once);
        }
    }
}
