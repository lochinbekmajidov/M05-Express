namespace M05_Express.Models;

public class Sale
{
    public int Id { get; set; }

    public int ProductId { get; set; }
    public string? Product { get; set; }

    public int Quantity { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.Now;
}