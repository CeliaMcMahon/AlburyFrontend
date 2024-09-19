using Moq;

namespace Albury.SuccessPillars.Tests.Queries
{
    public class GetAllSuccessPillarsQueryHandlerTests
    {
        private readonly Mock<ISuccessPillarRepository> _mockRepository;
        private readonly GetAllSuccessPillarsQueryHandler _handler;

        public GetAllSuccessPillarsQueryHandlerTests()
        {
            _mockRepository = new Mock<ISuccessPillarRepository>();
            _handler = new GetAllSuccessPillarsQueryHandler(_mockRepository.Object);
        }

        [Fact]
        public async Task Handle_ShouldReturnEmptyList_WhenNoSuccessPillarsExist()
        {
            // Arrange
            _mockRepository.Setup(repo => repo.GetAllAsync())
                .ReturnsAsync(new List<SuccessPillar>());

            // Act
            var result = await _handler.Handle(new GetAllSuccessPillarsQuery(), CancellationToken.None);

            // Assert
            Assert.Empty(result);
        }

        [Fact]
        public async Task Handle_ShouldReturnListOfSuccessPillarResponses_WhenSuccessPillarsExist()
        {
            // Arrange
            var successPillars = new List<SuccessPillar>
            {
                new SuccessPillar(Guid.NewGuid(), "Test SuccessPillar 1", true),
                new SuccessPillar(Guid.NewGuid(), "Test SuccessPillar 2", false)
            };

            _mockRepository.Setup(repo => repo.GetAllAsync())
                .ReturnsAsync(successPillars);

            // Act
            var result = await _handler.Handle(new GetAllSuccessPillarsQuery(), CancellationToken.None);

            // Assert
            Assert.Equal(successPillars.Count, result.Count());
            Assert.All(result, response => Assert.IsType<SuccessPillarResponse>(response));
            Assert.Equal(successPillars.Select(c => c.Name), result.Select(r => r.Name));
        }

        [Fact]
        public async Task Handle_ShouldCallGetAllAsync_ExactlyOnce()
        {
            // Arrange
            _mockRepository.Setup(repo => repo.GetAllAsync())
                .ReturnsAsync(new List<SuccessPillar>());

            // Act
            await _handler.Handle(new GetAllSuccessPillarsQuery(), CancellationToken.None);

            // Assert
            _mockRepository.Verify(repo => repo.GetAllAsync(), Times.Once);
        }
    }
}
