using Moq;

namespace Albury.SuccessPillars.Tests.Queries
{
    public class GetSuccessPillarByIdQueryHandlerTests
    {
        private readonly Mock<ISuccessPillarRepository> _mockRepository;
        private readonly GetSuccessPillarByIdQueryHandler _handler;

        public GetSuccessPillarByIdQueryHandlerTests()
        {
            _mockRepository = new Mock<ISuccessPillarRepository>();
            _handler = new GetSuccessPillarByIdQueryHandler(_mockRepository.Object);
        }

        [Fact]
        public async Task Handle_ValidId_ReturnsSuccessPillarResponse()
        {
            // Arrange
            var expectedSuccessPillarId = Guid.NewGuid();
            var expectedSuccessPillar = new SuccessPillar(expectedSuccessPillarId, "Test SuccessPillar", true);

            _mockRepository.Setup(r => r.GetByIdAsync(expectedSuccessPillarId))
                .ReturnsAsync(expectedSuccessPillar);

            // Act
            var result = await _handler.Handle(new GetSuccessPillarByIdQuery(expectedSuccessPillarId), CancellationToken.None);

            // Assert
            Assert.NotNull(result);
            Assert.Equal(expectedSuccessPillarId, result.Id);
            Assert.Equal(expectedSuccessPillar.Name, result.Name);
            _mockRepository.Verify(r => r.GetByIdAsync(expectedSuccessPillarId), Times.Once);
        }

        [Fact]
        public async Task Handle_InvalidId_ThrowsNotFoundException()
        {
            // Arrange
            var invalidId = Guid.NewGuid();

            _mockRepository.Setup(r => r.GetByIdAsync(invalidId))
                .ThrowsAsync(new NotFoundException($"SuccessPillar with id {invalidId} not found."));

            var query = new GetSuccessPillarByIdQuery(invalidId);

            // Act & Assert
            await Assert.ThrowsAsync<NotFoundException>(() =>
                _handler.Handle(query, CancellationToken.None));
            _mockRepository.Verify(r => r.GetByIdAsync(invalidId), Times.Once);
        }
    }
}
