namespace M05_Express.Models
{
    public class OrderRequest
    {
        public string? Phone { get; set; } = string.Empty;

        public string? Address { get; set; } = string.Empty;

        public string? Payment { get; set; } = string.Empty;

        public decimal Total { get; set; }

        public List<CartItem> Items { get; set; } = new();
    }

    public class CartItem
    {
        public string? Name { get; set; } = string.Empty;

        public int Qty { get; set; }

        public decimal Price { get; set; }
    }
}