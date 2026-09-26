using M05_Express.Data;
using M05_Express.Models;

namespace M05_Express.Services;

public class DispatchService
{
    private readonly ApplicationDbContext _db;

    public DispatchService(ApplicationDbContext db)
    {
        _db = db;
    }

    public Courier? GetNearest(double lat, double lng)
    {
        return _db.Couriers
            .Where(x => x.IsOnline)
            .OrderBy(x => DistanceHelper.Get(lat, lng, x.Latitude, x.Longitude))
            .FirstOrDefault();
    }
}