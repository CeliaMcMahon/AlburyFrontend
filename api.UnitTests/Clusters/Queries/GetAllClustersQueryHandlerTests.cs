using Moq;

namespace Albury.Clusters.Tests.Queries
{
    public class GetAllClustersQueryHandlerTests
    {
        private readonly Mock<IClusterRepository> _mockRepository;
        private readonly GetAllClustersQueryHandler _handler;

        public GetAllClustersQueryHandlerTests()
        {
            _mockRepository = new Mock<IClusterRepository>();
            _handler = new GetAllClustersQueryHandler(_mockRepository.Object);
        }

        [Fact]
        public async Task Handle_ShouldReturnEmptyList_WhenNoClustersExist()
        {
            // Arrange
            _mockRepository.Setup(repo => repo.GetAllAsync())
                .ReturnsAsync(new List<Cluster>());

            // Act
            var result = await _handler.Handle(new GetAllClustersQuery(), CancellationToken.None);

            // Assert
            Assert.Empty(result);
        }

        [Fact]
        public async Task Handle_ShouldReturnListOfClusterResponses_WhenClustersExist()
        {
            // Arrange
            var clusters = new List<Cluster>
            {
                new Cluster(Guid.NewGuid(), "Test Cluster 1", true),
                new Cluster(Guid.NewGuid(), "Test Cluster 2", false)
            };

            _mockRepository.Setup(repo => repo.GetAllAsync())
                .ReturnsAsync(clusters);

            // Act
            var result = await _handler.Handle(new GetAllClustersQuery(), CancellationToken.None);

            // Assert
            Assert.Equal(clusters.Count, result.Count());
            Assert.All(result, response => Assert.IsType<ClusterResponse>(response));
            Assert.Equal(clusters.Select(c => c.Name), result.Select(r => r.Name));
        }

        [Fact]
        public async Task Handle_ShouldCallGetAllAsync_ExactlyOnce()
        {
            // Arrange
            _mockRepository.Setup(repo => repo.GetAllAsync())
                .ReturnsAsync(new List<Cluster>());

            // Act
            await _handler.Handle(new GetAllClustersQuery(), CancellationToken.None);

            // Assert
            _mockRepository.Verify(repo => repo.GetAllAsync(), Times.Once);
        }
    }
}
