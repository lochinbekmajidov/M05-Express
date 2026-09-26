using Microsoft.EntityFrameworkCore;
using M05_Express.Models;

namespace M05_Express.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Order> Orders { get; set; }
        public DbSet<Courier> Couriers { get; set; }
        public DbSet<Product> Products { get; set; }
        
        public DbSet<Sale> Sales { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            
            modelBuilder.Entity<Product>()
                .Property(p => p.Price)
                .HasPrecision(18, 2);

            modelBuilder.Entity<Order>()
                .Property(o => o.TotalPrice)
                .HasPrecision(18, 2);

            modelBuilder.Entity<Order>()
                .Property(o => o.DeliveryPrice)
                .HasPrecision(18, 2);

           
            var products = new List<Product>();
            string[] types = { "BURGER", "LAVASH", "PIZZA", "SHASHLIK", "DRINK" };
            
            
            string[] names = { "Klassik", "Maxsus", "Pishloqli", "Achchiq", "Gigant", "Mini" };

            for (int i = 1; i <= 30; i++)
            {
                string currentTag = types[(i - 1) % types.Length];
                string currentSubName = names[(i - 1) % names.Length];

                products.Add(new Product
                {
                    Id = i,
                    Name = $"{currentSubName} {currentTag.ToLower().Replace("drink", "ichimlik")}",
                    Price = 15000 + (i * 500), 
                    Tag = currentTag,
                    Img = $"/images/food{i % 10}.jpg", 
                    Desc = "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan."
                });
            }

            modelBuilder.Entity<Product>().HasData(products);

            base.OnModelCreating(modelBuilder);
        }
    }
}