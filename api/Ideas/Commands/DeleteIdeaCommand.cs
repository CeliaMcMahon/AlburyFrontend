using MediatR;

/// <summary>
/// Represents a command to delete an existing idea in the Albury system.
/// This command only requires the unique identifier of the idea to be deleted.
/// </summary>
public record DeleteIdeaCommand(
    /// <summary>The unique identifier of the idea to be deleted.</summary>
    Guid Id
) : IRequest<bool>;
