using Moq;

namespace Albury.Impacts.Tests.Queries
{
  public class GetAllImpactsQueryHandlerTests
  {
    private readonly Mock<IImpactRepository> _mockRepository;
    private readonly GetAllImpactsQueryHahndler _handler;

    public GetAllImpactsQueryHandlerTests()
    {
      _mockRepository = new Mock<IImpactRepository>();
      _handler = new GetAllImpactsQueryHandler(_mockRepository.Object);
    }

    [Fact]
    public async Task Handle_ShouldReturnEmptyList_WhenNoImpactsExist()
    {
      // Arrange
      _mockRepository.Setup(repo => repo.GetAllAsync())
        .ReturnsAsync(new List<Impact>());

      // Act
      var result = await _handler.Handle(new GetAllImpactsQuery(), CancellationToken.None);

      // Assert
      Assert.Empty(result);
    }

    [Fact]
    public async Task Handle_ShouldReturnListOfImpactResponses_WhenImpactsExist()
    {
      // Arrange
      var impacts = new List<Impact>
    {
      new Impact(Guid.NewGuid(), "Test Impact 1", true),
      new Impact(Guid.NewGuid(), "Test Impact 2", false)
    };

      _mockRepository.Setup(repo => repo.GetAllAsync())
        .ReturnsAsync(impacts);

      // Act
      var result = await _handler.Handle(new GetAllImpactsQuery(), CancellationToken.None);

      // Assert
      Assert.Equal(impacts.Count, result.Count());
      Assert.All(result, response => Assert.IsType<ImpactResponse>(response));
      Assert.Equal(impacts.Select(c => c.Name), result.Select(r => r.Name));
    }

    [Fact]
    public async Task Handle_ShouldCallGetAllAsync_ExactlyOnce()
    {
      // Arrange
      _mockRepository.Setup(repo => repo.GetAllAsync())
        .ReturnsAsync(new List<Impact>());

      // Act
      await _handler.Handle(new GetAllImpactsQuery(), CancellationToken.None);

      // Assert
      _mockRepository.Verify(repo => repo.GetAllAsync(), Times.Once);
    }
  }
}