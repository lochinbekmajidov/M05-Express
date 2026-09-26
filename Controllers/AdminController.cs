using M05_Express.Data;
using Microsoft.AspNetCore.Mvc;

public class AdminController : Controller
{
    private readonly ApplicationDbContext _db;

    public AdminController(ApplicationDbContext db)
    {
        _db = db;
    }

    public IActionResult Index()
    {
        var orders = _db.Orders
            .OrderByDescending(o => o.CreatedAt)
            .ToList();

        return View(orders);
    }
}