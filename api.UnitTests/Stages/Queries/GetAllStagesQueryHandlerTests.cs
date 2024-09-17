using Moq;

namespace Albury.Stages.Tests.Queries
{
    public class GetAllStagesQueryHandlerTests
    {
        private readonly Mock<IStageRepository> _mockRepository;
        private readonly GetAllStagesQueryHandler _handler;

        public GetAllStagesQueryHandlerTests()
        {
            _mockRepository = new Mock<IStageRepository>();
            _handler = new GetAllStagesQueryHandler(_mockRepository.Object);
        }

        [Fact]
        public async Task Handle_ShouldReturnEmptyList_WhenNoStagesExist()
        {
            // Arrange
            _mockRepository.Setup(repo => repo.GetAllAsync())
                .ReturnsAsync(new List<Stage>());

            // Act
            var result = await _handler.Handle(new GetAllStagesQuery(), CancellationToken.None);

            // Assert
            Assert.Empty(result);
        }

        [Fact]
        public async Task Handle_ShouldReturnListOfStageResponses_WhenStagesExist()
        {
            // Arrange
            var stages = new List<Stage>
            {
                new Stage(Guid.NewGuid(), "Test Stage 1", "#000000", true),
                new Stage(Guid.NewGuid(), "Test Stage 2", "#EAEAEA", false)
            };

            _mockRepository.Setup(repo => repo.GetAllAsync())
                .ReturnsAsync(stages);

            // Act
            var result = await _handler.Handle(new GetAllStagesQuery(), CancellationToken.None);

            // Assert
            Assert.Equal(stages.Count, result.Count());
            Assert.All(result, response => Assert.IsType<StageResponse>(response));
            Assert.Equal(stages.Select(c => c.Name), result.Select(r => r.Name));
        }

        [Fact]
        public async Task Handle_ShouldCallGetAllAsync_ExactlyOnce()
        {
            // Arrange
            _mockRepository.Setup(repo => repo.GetAllAsync())
                .ReturnsAsync(new List<Stage>());

            // Act
            await _handler.Handle(new GetAllStagesQuery(), CancellationToken.None);

            // Assert
            _mockRepository.Verify(repo => repo.GetAllAsync(), Times.Once);
        }
    }
}
