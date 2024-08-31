using MediatR;

public class GetToward2050ByIdQueryHandler : IRequestHandler<GetToward2050ByIdQuery, Toward2050Response>
{
    private readonly IToward2050Repository _toward2050Repository;

    public GetToward2050ByIdQueryHandler(IToward2050Repository toward2050Repository)
    {
        _toward2050Repository = toward2050Repository;
    }

    public async Task<Toward2050Response> Handle(GetToward2050ByIdQuery request, CancellationToken cancellationToken)
    {
        var toward2050 = await _toward2050Repository.GetAsync(request.Id);
        return new Toward2050Response(toward2050.Id, toward2050.Name, toward2050.IsVisible);
    }
}