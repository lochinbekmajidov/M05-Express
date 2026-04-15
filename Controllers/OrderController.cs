using Microsoft.AspNetCore.Mvc;
using M05_Express.Models;
using M05_Express.Services;
using M05_Express.Data;
using M05_Express.Hubs; // OrderHub uchun
using Microsoft.AspNetCore.SignalR; // IHubContext uchun
using Microsoft.EntityFrameworkCore;

namespace M05_Express.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrderController : ControllerBase
{
    private readonly IPaymentService _paymentService;
    private readonly ApplicationDbContext _db;
    private readonly IHubContext<OrderHub> _hubContext; // SignalR uchun

    // Konstruktorga _hubContext ni qo'shdik
    public OrderController(IPaymentService paymentService, ApplicationDbContext db, IHubContext<OrderHub> hubContext)
    {
        _paymentService = paymentService;
        _db = db;
        _hubContext = hubContext;
    }

    [HttpPost("create")]
    public async Task<IActionResult> Create([FromBody] Order order)
    {
        if (order == null) return BadRequest("Ma'lumotlar xato.");

        order.CreatedAt = DateTime.Now;
        order.Status = "Yangi"; // Boshlang'ich status

        _db.Orders.Add(order);
        await _db.SaveChangesAsync();

        // 1. SignalR orqali jonli xabar yuborish
        await _hubContext.Clients.All.SendAsync("ReceiveOrder", order);

        // 2. To'lov URL'ini olish
        var url = await _paymentService.GetPaymentUrl(order.Prepayment, order.Id);
        
        return Ok(new { OrderId = order.Id, PaymentUrl = url });
    }

    [HttpGet("all")]
    public async Task<IActionResult> GetAll() 
    {
        var orders = await _db.Orders.OrderByDescending(o => o.CreatedAt).ToListAsync();
        return Ok(orders); 
    }

    [HttpPost("update-status/{id}")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] StatusUpdateModel model)
    {
        var order = await _db.Orders.FindAsync(id);
        if (order == null) return NotFound();

        order.Status = model.Status;
        await _db.SaveChangesAsync();
        
        // Status o'zgarganda ham signal yuborishimiz mumkin
        await _hubContext.Clients.All.SendAsync("UpdateOrder", order);
        
        return Ok();
    }

    [HttpPost("cancel/{id}")]
public async Task<IActionResult> Cancel(int id)
{
    var order = await _db.Orders.FindAsync(id);
    
    if (order == null) 
    {
        return NotFound("Buyurtma topilmadi!");
    }

    order.Status = "Cancelled";
    await _db.SaveChangesAsync();
    
    // SignalR orqali barcha adminlarga xabar berish
    await _hubContext.Clients.All.SendAsync("UpdateOrder", order);
    
    return Ok(new { message = "Bekor qilindi" });
}
}

// Yordamchi klass (Status o'zgartirish uchun)
public class StatusUpdateModel { public string Status { get; set; } }