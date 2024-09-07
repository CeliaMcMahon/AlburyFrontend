using Moq;

namespace Albury.Clusters.Tests.Queries
{
    public class GetClusterByIdQueryHandlerTests
    {
        private readonly Mock<IClusterRepository> _mockRepository;
        private readonly GetClusterByIdQueryHandler _handler;

        public GetClusterByIdQueryHandlerTests()
        {
            _mockRepository = new Mock<IClusterRepository>();
            _handler = new GetClusterByIdQueryHandler(_mockRepository.Object);
        }

        [Fact]
        public async Task Handle_ValidId_ReturnsClusterResponse()
        {
            // Arrange
            var expectedClusterId = Guid.NewGuid();
            var expectedCluster = new Cluster(expectedClusterId, "Test Cluster", true);

            _mockRepository.Setup(r => r.GetByIdAsync(expectedClusterId))
                .ReturnsAsync(expectedCluster);

            // Act
            var result = await _handler.Handle(new GetClusterByIdQuery(expectedClusterId), CancellationToken.None);

            // Assert
            Assert.NotNull(result);
            Assert.Equal(expectedClusterId, result.Id);
            Assert.Equal(expectedCluster.Name, result.Name);
            _mockRepository.Verify(r => r.GetByIdAsync(expectedClusterId), Times.Once);
        }

        [Fact]
        public async Task Handle_InvalidId_ThrowsNotFoundException()
        {
            // Arrange
            var invalidId = Guid.NewGuid();

            _mockRepository.Setup(r => r.GetByIdAsync(invalidId))
                .ThrowsAsync(new NotFoundException($"Cluster with id {invalidId} not found."));

            var query = new GetClusterByIdQuery(invalidId);

            // Act & Assert
            await Assert.ThrowsAsync<NotFoundException>(() =>
                _handler.Handle(query, CancellationToken.None));
            _mockRepository.Verify(r => r.GetByIdAsync(invalidId), Times.Once);
        }
    }
}
