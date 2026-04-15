using M05_Express.Data;
using M05_Express.Models;

namespace M05_Express.Services;

public class OrderService
{
    private readonly ApplicationDbContext _db;

    public OrderService(ApplicationDbContext db)
    {
        _db = db;
    }

    // Bitta metod yetarli
    public List<Order> GetAllOrders()
    {
        return _db.Orders.OrderByDescending(o => o.CreatedAt).ToList();
    }
}