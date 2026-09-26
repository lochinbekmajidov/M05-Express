namespace M05_Express.Models;

public class Courier
{
    public int Id { get; set; }
    public string Name { get; set; }

    public double Latitude { get; set; }
    public double Longitude { get; set; }

    public bool IsOnline { get; set; }
}