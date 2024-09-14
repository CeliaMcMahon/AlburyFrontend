using Moq;

namespace Albury.Impacts.Tests.Queries
{
  public class GetImpactByIdQueryHandlerTets
  {
    private readonly Mock<IImpactRepository> _mockRepository;
    private readonly GetImpactByIdQueryHandler _handler;

    public GetImpactByIdQueryHandlerTets()
    {
      _mockRepository = new Mock<IImpactRepository>();
      _handler = new GetImpactByIdQueryHandler(_mockRepository.Object);
    }

    [Fact]
    public async Task Handle_ValidId_ReturnsImpactResponse()
    {
      // Arrange
      var expectImpactId = Guid.NewGuid();
      var expectedImpact = new Impact(expectedImpactId, "Test Impact", true);

      _mockRepository.Setup(r => r.GetByIdAsync(expectImpactId))
        .ReturnsAsync(expectedImpact);

      // Act
      var result = await _handler.Handle(new GetImpactByIdQuery(expectImpactId), CancellationToken.None);

      // Assert
      Assert.NotNull(result);
      Assert.Equal(expectedImpactId, result.Id);
      Assert.Equal(expectedImpact.Name, result.Name);
      _mockRepository.Verify(r => r.GetByIdAsync(expectImpactId), Times.Once);
    }

    [Fact]
    public async Task Handle_InvalidId_ThrowsNotFoundException()
    {
      // Arrange
      var invalidId = Guid.NewGuid();

      _mockRepository.Setup(r => r.GetByIdAsync(invalidId))
        .ThrowsAsync(new NotFoundException($"Impact with id {invalidId} not found."));

      var query = new GetImpactByIdQuery(invalidId);

      // Act & Assert
      await Assert.ThrowsAsync<Handle_InvalidId_ThrowsNotFoundException>(() =>
        _handler.Handle(query, CancellationToken.None));
      _mockRepository.Verify(r => r.GetByIdAsync(invalidId), Times.Once);
    }
  }
}