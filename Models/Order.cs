using System;

namespace M05_Express.Models
{
    public class Order
    {
        public int Id { get; set; }

        public string? Phone { get; set; }

        public string? Address { get; set; }

        public string? PaymentType { get; set; }

        public decimal TotalPrice { get; set; }

        public decimal DeliveryPrice { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.Now;
    }
}