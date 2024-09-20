using Moq;

namespace Albury.InnovationTypes.Tests.Queries
{
    public class GetAllInnovationTypesQueryHandlerTests
    {
        private readonly Mock<IInnovationTypeRepository> _mockRepository;
        private readonly GetAllInnovationTypesQueryHandler _handler;

        public GetAllInnovationTypesQueryHandlerTests()
        {
            _mockRepository = new Mock<IInnovationTypeRepository>();
            _handler = new GetAllInnovationTypesQueryHandler(_mockRepository.Object);
        }

        [Fact]
        public async Task Handle_ShouldReturnEmptyList_WhenNoInnovationTypesExist()
        {
            // Arrange
            _mockRepository.Setup(repo => repo.GetAllAsync())
                .ReturnsAsync(new List<InnovationType>());

            // Act
            var result = await _handler.Handle(new GetAllInnovationTypesQuery(), CancellationToken.None);

            // Assert
            Assert.Empty(result);
        }

        [Fact]
        public async Task Handle_ShouldReturnListOfInnovationTypeResponses_WhenInnovationTypesExist()
        {
            // Arrange
            var innovationTypes = new List<InnovationType>
            {
                new InnovationType(Guid.NewGuid(), "Test InnovationType 1", true),
                new InnovationType(Guid.NewGuid(), "Test InnovationType 2", false)
            };

            _mockRepository.Setup(repo => repo.GetAllAsync())
                .ReturnsAsync(innovationTypes);

            // Act
            var result = await _handler.Handle(new GetAllInnovationTypesQuery(), CancellationToken.None);

            // Assert
            Assert.Equal(innovationTypes.Count, result.Count());
            Assert.All(result, response => Assert.IsType<InnovationTypeResponse>(response));
            Assert.Equal(innovationTypes.Select(c => c.Name), result.Select(r => r.Name));
        }

        [Fact]
        public async Task Handle_ShouldCallGetAllAsync_ExactlyOnce()
        {
            // Arrange
            _mockRepository.Setup(repo => repo.GetAllAsync())
                .ReturnsAsync(new List<InnovationType>());

            // Act
            await _handler.Handle(new GetAllInnovationTypesQuery(), CancellationToken.None);

            // Assert
            _mockRepository.Verify(repo => repo.GetAllAsync(), Times.Once);
        }
    }
}
