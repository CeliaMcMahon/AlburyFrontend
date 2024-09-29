using Albury.Ideas.Commands;
using Moq;

namespace Albury.Ideas.Tests.Commands;
public class CreateIdeaCommandHandlerTests
{
    private readonly Mock<IIdeaRepository> _mockRepository;
    private readonly CreateIdeaCommandHandler _handler;

    public CreateIdeaCommandHandlerTests()
    {
        _mockRepository = new Mock<IIdeaRepository>();
        _handler = new CreateIdeaCommandHandler(_mockRepository.Object);
    }

    [Fact]
    public async Task Handle_ValidCommand_ReturnsIdeaResponse()
    {
        var clusterId = Guid.NewGuid();
        var towards2050Ids = new List<Guid> { Guid.NewGuid() };
        var successPillarIds = new List<Guid> { Guid.NewGuid() };
        var impactIds = new List<Guid> { Guid.NewGuid() };
        var userId = Guid.NewGuid();

        // Arrange
        var command = new CreateIdeaCommand
        (
            Name: "Test Idea",
            Description: "Test Description",
            Benefit: "Test Benefit",
            UserId: userId,
            IdeatorClusterId: clusterId,
            Towards2050Ids: towards2050Ids,
            SuccessPillarIds: successPillarIds,
            ImpactIds: impactIds
        );

        var createdIdea = new Idea(
            name: "Test Idea",
            description: "Test Description",
            benefit: "Test Benefit",
            userId: userId,
            ideatorClusterId: clusterId,
            towards2050Ids: towards2050Ids,
            successPillarIds: successPillarIds,
            impactIds: impactIds
        );

        _mockRepository.Setup(r => r.CreateAsync(It.IsAny<Idea>()))
            .ReturnsAsync(createdIdea);

        // Act
        var result = await _handler.Handle(command, CancellationToken.None);

        // Assert
        Assert.NotNull(result);
        Assert.IsType<IdeaResponse>(result);
        _mockRepository.Verify(r => r.CreateAsync(It.IsAny<Idea>()), Times.Once);
    }

    [Fact]
    public async Task Handle_RepositoryThrowsException_ThrowsCreationException()
    {
        // Arrange
        var clusterId = Guid.NewGuid();
        var towards2050Ids = new List<Guid> { Guid.NewGuid() };
        var successPillarIds = new List<Guid> { Guid.NewGuid() };
        var impactIds = new List<Guid> { Guid.NewGuid() };
        var userId = Guid.NewGuid();

        var command = new CreateIdeaCommand
        (
            Name: "Test Idea",
            Description: "Test Description",
            Benefit: "Test Benefit",
            UserId: userId,
            IdeatorClusterId: clusterId,
            Towards2050Ids: towards2050Ids,
            SuccessPillarIds: successPillarIds,
            ImpactIds: impactIds
        );

        _mockRepository.Setup(r => r.CreateAsync(It.IsAny<Idea>()))
            .ThrowsAsync(new Exception("Repository error"));

        // Act & Assert
        await Assert.ThrowsAsync<CreationException>(() =>
            _handler.Handle(command, CancellationToken.None));
    }
}