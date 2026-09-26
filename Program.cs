using M05_Express.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// 1. Controller va View xizmatlarini qo'shish (BU JUDA MUHIM!)
// Sizda MapControllerRoute borligi uchun bu xizmat shart.
builder.Services.AddControllersWithViews();
builder.Services.AddControllers();

// 2. Ma'lumotlar bazasi xizmati
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection"),
        sqlServerOptionsAction: sqlOptions =>
        {
            sqlOptions.EnableRetryOnFailure(); // Qayta urinishni yoqish
        }));

// 3. Authorization xizmati
builder.Services.AddAuthorization();

var app = builder.Build();

// 4. Pipeline (sozlamalar ketma-ketligi)
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();
app.MapControllers();

// 5. Avtorizatsiya (Routingdan keyin bo'lishi kerak)
app.UseAuthorization();

// 6. Marshrutlash (Route)
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.Run();