namespace M05_Express.Models;

public class Order {
    public int Id { get; set; }
    public string? CustomerName { get; set; }
    public string? PhoneNumber { get; set; }
    public string? OrderDetails { get; set; }
    public string Address { get; set; }
    public decimal TotalAmount { get; set; }
    // Avtomatik 30% to'lov hisoblagich
    public decimal Prepayment => TotalAmount * 0.3m;
}