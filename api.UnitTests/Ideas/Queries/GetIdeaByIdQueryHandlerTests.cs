using Moq;

namespace Albury.Ideas.Tests.Queries;
public class GetIdeaByIdQueryHandlerTests
{
    private readonly Mock<IIdeaRepository> _mockRepository;
    private readonly GetIdeaByIdQueryHandler _handler;

    public GetIdeaByIdQueryHandlerTests()
    {
        _mockRepository = new Mock<IIdeaRepository>();
        _handler = new GetIdeaByIdQueryHandler(_mockRepository.Object);
    }

    [Fact]
    public async Task Handle_ValidId_ReturnsIdeaResponse()
    {
        // Arrange
        var userId = Guid.NewGuid();
        var clusterId = Guid.NewGuid();
        var towards2050Ids = new List<Guid> { Guid.NewGuid() };
        var successPillarIds = new List<Guid> { Guid.NewGuid() };
        var impactIds = new List<Guid> { Guid.NewGuid() };
        var ideaId = Guid.NewGuid();
        var idea = new Idea(
                name: "Test Idea",
                description: "Test Description",
                benefit: "Test Benefit",
                userId: userId,
                ideatorClusterId: clusterId,
                towards2050Ids: towards2050Ids,
                successPillarIds: successPillarIds,
                impactIds: impactIds
        );

        var expectedResponse = idea.ToResponse();

        _mockRepository.Setup(r => r.GetByIdAsync(ideaId))
            .ReturnsAsync(idea);

        var query = new GetIdeaByIdQuery(ideaId);

        // Act
        var result = await _handler.Handle(query, CancellationToken.None);

        // Assert
        Assert.NotNull(result);
        Assert.Equal(expectedResponse.Id, result.Id);
        Assert.Equal(expectedResponse.Name, result.Name);
        Assert.Equal(expectedResponse.Description, result.Description);
        Assert.Equal(expectedResponse.Benefit, result.Benefit);
        Assert.Equal(expectedResponse.IdeatorClusterId, result.IdeatorClusterId);
        Assert.Equal(expectedResponse.Towards2050Ids, result.Towards2050Ids);
        Assert.Equal(expectedResponse.SuccessPillarIds, result.SuccessPillarIds);
        Assert.Equal(expectedResponse.ImpactIds, result.ImpactIds);
        _mockRepository.Verify(r => r.GetByIdAsync(ideaId), Times.Once);
    }

    [Fact]
    public async Task Handle_InvalidId_ThrowsNotFoundException()
    {
        // Arrange
        var invalidId = Guid.NewGuid();
        _mockRepository.Setup(r => r.GetByIdAsync(invalidId))
            .ThrowsAsync(new Exception("Idea not found"));

        var query = new GetIdeaByIdQuery(invalidId);

        // Act & Assert
        await Assert.ThrowsAsync<NotFoundException>(() =>
            _handler.Handle(query, CancellationToken.None));
        _mockRepository.Verify(r => r.GetByIdAsync(invalidId), Times.Once);
    }
}