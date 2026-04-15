using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace M05_Express.Models;

public class Order 
{
    public int Id { get; set; }
    
    public string? CustomerName { get; set; }
    
    public string? PhoneNumber { get; set; }
    
    public string? OrderDetails { get; set; }
    
    [Required]
    public string Address { get; set; } = string.Empty;
    
    public decimal TotalAmount { get; set; }
    
    // Status maydoni - buyurtma holatini kuzatish uchun
    // Boshlang'ich qiymat "New" (Yangi) deb belgilandi
    public string Status { get; set; } = "New";

    [NotMapped]
    public decimal Prepayment => TotalAmount * 0.3m;

    public DateTime CreatedAt { get; set; } = DateTime.Now;
}