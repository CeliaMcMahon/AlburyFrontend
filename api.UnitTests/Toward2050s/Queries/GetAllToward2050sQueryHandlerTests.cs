using Moq;

namespace Albury.Toward2050s.Tests.Queries
{
    public class GetAllToward2050sQueryHandlerTests
    {
        private readonly Mock<IToward2050Repository> _mockRepository;
        private readonly GetAllToward2050sQueryHandler _handler;

        public GetAllToward2050sQueryHandlerTests()
        {
            _mockRepository = new Mock<IToward2050Repository>();
            _handler = new GetAllToward2050sQueryHandler(_mockRepository.Object);
        }

        [Fact]
        public async Task Handle_ShouldReturnEmptyList_WhenNoToward2050sExist()
        {
            // Arrange
            _mockRepository.Setup(repo => repo.GetAllAsync())
                .ReturnsAsync(new List<Toward2050>());

            // Act
            var result = await _handler.Handle(new GetAllToward2050sQuery(), CancellationToken.None);

            // Assert
            Assert.Empty(result);
        }

        [Fact]
        public async Task Handle_ShouldReturnListOfToward2050Responses_WhenToward2050sExist()
        {
            // Arrange
            var toward2050s = new List<Toward2050>
            {
                new Toward2050(Guid.NewGuid(), "Test Toward2050 1", true),
                new Toward2050(Guid.NewGuid(), "Test Toward2050 2", false)
            };

            _mockRepository.Setup(repo => repo.GetAllAsync())
                .ReturnsAsync(toward2050s);

            // Act
            var result = await _handler.Handle(new GetAllToward2050sQuery(), CancellationToken.None);

            // Assert
            Assert.Equal(toward2050s.Count, result.Count());
            Assert.All(result, response => Assert.IsType<Toward2050Response>(response));
            Assert.Equal(toward2050s.Select(c => c.Name), result.Select(r => r.Name));
        }

        [Fact]
        public async Task Handle_ShouldCallGetAllAsync_ExactlyOnce()
        {
            // Arrange
            _mockRepository.Setup(repo => repo.GetAllAsync())
                .ReturnsAsync(new List<Toward2050>());

            // Act
            await _handler.Handle(new GetAllToward2050sQuery(), CancellationToken.None);

            // Assert
            _mockRepository.Verify(repo => repo.GetAllAsync(), Times.Once);
        }
    }
}
