namespace M05_Express.Models;

public class Product
{
    public int Id { get; set; }

    public string? Name { get; set; } = string.Empty;

    public decimal Price { get; set; }

    public string? Img { get; set; } = string.Empty;

    public string? Tag { get; set; } = string.Empty;
    public string? Desc { get; set; } 
    
}