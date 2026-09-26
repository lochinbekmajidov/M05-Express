using Microsoft.AspNetCore.Mvc;
using M05_Express.Services;
using M05_Express.Models;

namespace M05_Express.Controllers;

[ApiController]
[Route("api/payment")]
public class PaymentController : ControllerBase
{
    private readonly StripePaymentService _stripe;
    private readonly PaymeService _payme;

    public PaymentController()
    {
        _stripe = new StripePaymentService();
        _payme = new PaymeService();
    }

    [HttpPost("create")]
    public async Task<IActionResult> Create([FromBody] PaymentRequest req)
    {
        string url = "";

        if (req.Method == "Stripe")
            url = await _stripe.CreatePayment(req.Amount, req.OrderId);

        if (req.Method == "Payme")
            url = await _payme.CreatePayment(req.Amount, req.OrderId);

        return Ok(new { paymentUrl = url });
    }
}