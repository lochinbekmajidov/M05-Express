namespace M05_Express.Models;

public class Product 
{
    public int Id { get; set; }
    
    // ? qo'shsangiz warning yo'qoladi
    public string? Name { get; set; } 
    
    public decimal Price { get; set; }
}