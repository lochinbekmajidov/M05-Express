namespace M05_Express.Models;

public class PaymentRequest
{
    public int OrderId { get; set; }
    public decimal Amount { get; set; }
    public string? Method { get; set; } 
}