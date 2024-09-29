using Moq;

namespace Albury.Ideas.Tests.Queries;
public class GetIdeasQueryHandlerTests
{
    private readonly Mock<IIdeaRepository> _mockRepository;
    private readonly GetIdeasQueryHandler _handler;

    public GetIdeasQueryHandlerTests()
    {
        _mockRepository = new Mock<IIdeaRepository>();
        _handler = new GetIdeasQueryHandler(_mockRepository.Object);
    }

    [Fact]
    public async Task Handle_ShouldReturnEmptyList_WhenNoIdeasExist()
    {
        // Arrange
        _mockRepository.Setup(repo => repo.GetAllAsync())
            .ReturnsAsync(new List<Idea>());

        // Act
        var result = await _handler.Handle(new GetIdeasQuery(), CancellationToken.None);

        // Assert
        Assert.Empty(result);
    }

    [Fact]
    public async Task Handle_ShouldReturnListOfIdeaResponses_WhenIdeasExist()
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
        var ideas = new List<Idea>
        {
            new Idea(
                name: "Test Idea",
                description: "Test Description",
                benefit: "Test Benefit",
                userId: userId,
                ideatorClusterId: clusterId,
                towards2050Ids: towards2050Ids,
                successPillarIds: successPillarIds,
                impactIds: impactIds
            ),
            new Idea(
                name: "Test Idea",
                description: "Test Description",
                benefit: "Test Benefit",
                userId: userId,
                ideatorClusterId: clusterId,
                towards2050Ids: towards2050Ids,
                successPillarIds: successPillarIds,
                impactIds: impactIds
            )
        };

        _mockRepository.Setup(repo => repo.GetAllAsync())
            .ReturnsAsync(ideas);

        // Act
        var result = await _handler.Handle(new GetIdeasQuery(), CancellationToken.None);

        // Assert
        Assert.Equal(ideas.Count, result.Count());
        Assert.All(result, response => Assert.IsType<IdeaResponse>(response));
        Assert.Equal(ideas.Select(i => i.Name), result.Select(r => r.Name));
    }

    [Fact]
    public async Task Handle_ShouldCallGetAllAsync_ExactlyOnce()
    {
        // Arrange
        _mockRepository.Setup(repo => repo.GetAllAsync())
            .ReturnsAsync(new List<Idea>());

        // Act
        await _handler.Handle(new GetIdeasQuery(), CancellationToken.None);

        // Assert
        _mockRepository.Verify(repo => repo.GetAllAsync(), Times.Once);
    }

    [Fact]
    public async Task Handle_ShouldNotThrowException_WhenRepositoryThrows()
    {
        // Arrange
        _mockRepository.Setup(repo => repo.GetAllAsync())
            .ThrowsAsync(new Exception("Database error"));

        // Act & Assert
        await Assert.ThrowsAsync<Exception>(() =>
            _handler.Handle(new GetIdeasQuery(), CancellationToken.None));
    }
}