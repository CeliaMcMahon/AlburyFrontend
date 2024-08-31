using MediatR;

public class GetAllToward2050sQueryHandler : IRequestHandler<GetAllToward2050sQuery, IEnumerable<Toward2050Response>>
{
    private readonly IToward2050Repository _toward2050Repository;

    public GetAllToward2050sQueryHandler(IToward2050Repository toward2050Repository)
    {
        _toward2050Repository = toward2050Repository;
    }

    public async Task<IEnumerable<Toward2050Response>> Handle(GetAllToward2050sQuery request, CancellationToken cancellationToken)
    {
        var toward2050s = await _toward2050Repository.GetAllAsync();
        return toward2050s.Select(c => new Toward2050Response(c.Id, c.Name, c.IsVisible));
    }
}