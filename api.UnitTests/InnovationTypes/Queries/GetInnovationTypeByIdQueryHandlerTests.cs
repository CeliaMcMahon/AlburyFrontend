using Moq;

namespace Albury.InnovationTypes.Tests.Queries
{
    public class GetInnovationTypeByIdQueryHandlerTests
    {
        private readonly Mock<IInnovationTypeRepository> _mockRepository;
        private readonly GetInnovationTypeByIdQueryHandler _handler;

        public GetInnovationTypeByIdQueryHandlerTests()
        {
            _mockRepository = new Mock<IInnovationTypeRepository>();
            _handler = new GetInnovationTypeByIdQueryHandler(_mockRepository.Object);
        }

        [Fact]
        public async Task Handle_ValidId_ReturnsInnovationTypeResponse()
        {
            // Arrange
            var expectedInnovationTypeId = Guid.NewGuid();
            var expectedInnovationType = new InnovationType(expectedInnovationTypeId, "Test InnovationType", true);

            _mockRepository.Setup(r => r.GetByIdAsync(expectedInnovationTypeId))
                .ReturnsAsync(expectedInnovationType);

            // Act
            var result = await _handler.Handle(new GetInnovationTypeByIdQuery(expectedInnovationTypeId), CancellationToken.None);

            // Assert
            Assert.NotNull(result);
            Assert.Equal(expectedInnovationTypeId, result.Id);
            Assert.Equal(expectedInnovationType.Name, result.Name);
            _mockRepository.Verify(r => r.GetByIdAsync(expectedInnovationTypeId), Times.Once);
        }

        [Fact]
        public async Task Handle_InvalidId_ThrowsNotFoundException()
        {
            // Arrange
            var invalidId = Guid.NewGuid();

            _mockRepository.Setup(r => r.GetByIdAsync(invalidId))
                .ThrowsAsync(new NotFoundException($"InnovationType with id {invalidId} not found."));

            var query = new GetInnovationTypeByIdQuery(invalidId);

            // Act & Assert
            await Assert.ThrowsAsync<NotFoundException>(() =>
                _handler.Handle(query, CancellationToken.None));
            _mockRepository.Verify(r => r.GetByIdAsync(invalidId), Times.Once);
        }
    }
}
