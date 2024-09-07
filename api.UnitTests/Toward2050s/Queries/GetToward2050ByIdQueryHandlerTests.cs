using Moq;

namespace Albury.Toward2050s.Tests.Queries
{
    public class GetToward2050ByIdQueryHandlerTests
    {
        private readonly Mock<IToward2050Repository> _mockRepository;
        private readonly GetToward2050ByIdQueryHandler _handler;

        public GetToward2050ByIdQueryHandlerTests()
        {
            _mockRepository = new Mock<IToward2050Repository>();
            _handler = new GetToward2050ByIdQueryHandler(_mockRepository.Object);
        }

        [Fact]
        public async Task Handle_ValidId_ReturnsToward2050Response()
        {
            // Arrange
            var expectedToward2050Id = Guid.NewGuid();
            var expectedToward2050 = new Toward2050(expectedToward2050Id, "Test Toward2050", true);

            _mockRepository.Setup(r => r.GetByIdAsync(expectedToward2050Id))
                .ReturnsAsync(expectedToward2050);

            // Act
            var result = await _handler.Handle(new GetToward2050ByIdQuery(expectedToward2050Id), CancellationToken.None);

            // Assert
            Assert.NotNull(result);
            Assert.Equal(expectedToward2050Id, result.Id);
            Assert.Equal(expectedToward2050.Name, result.Name);
            _mockRepository.Verify(r => r.GetByIdAsync(expectedToward2050Id), Times.Once);
        }

        [Fact]
        public async Task Handle_InvalidId_ThrowsNotFoundException()
        {
            // Arrange
            var invalidId = Guid.NewGuid();

            _mockRepository.Setup(r => r.GetByIdAsync(invalidId))
                .ThrowsAsync(new NotFoundException($"Toward2050 with id {invalidId} not found."));

            var query = new GetToward2050ByIdQuery(invalidId);

            // Act & Assert
            await Assert.ThrowsAsync<NotFoundException>(() =>
                _handler.Handle(query, CancellationToken.None));
            _mockRepository.Verify(r => r.GetByIdAsync(invalidId), Times.Once);
        }
    }
}
