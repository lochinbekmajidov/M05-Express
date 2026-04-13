using Microsoft.AspNetCore.Mvc;
using M05_Express.Models;
using M05_Express.Services;

namespace M05_Express.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrderController : ControllerBase {
    private readonly IPaymentService _paymentService;
    public OrderController(IPaymentService paymentService) => _paymentService = paymentService;

    [HttpPost("create")]
    public async Task<IActionResult> Create([FromBody] Order order) {
        var url = await _paymentService.GetPaymentUrl(order.Prepayment, order.Id);
        return Ok(new { PaymentUrl = url });
    }
}