using Microsoft.EntityFrameworkCore;
using M05_Express.Models;

namespace M05_Express.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

    public DbSet<Order> Orders { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Order>()
            .Property(o => o.TotalAmount)
            .HasPrecision(18, 2);
    
        // Prepayment ni olib tashladik, chunki u [NotMapped]
    }
}