using Microsoft.EntityFrameworkCore;
using M05_Express.Data;
using M05_Express.Services;
using M05_Express.Hubs; // OrderHub uchun

var builder = WebApplication.CreateBuilder(args);

// 1. Bazani ulash
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext<ApplicationDbContext>(options => options.UseSqlServer(connectionString));

// 2. CORS sozlamasi (Frontenddan keladigan so'rovlar uchun)
builder.Services.AddCors(options => {
    options.AddPolicy("AllowAll", policy => 
        policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());
});

// 3. SignalR va Servislar
builder.Services.AddSignalR();
builder.Services.AddScoped<OrderService>();
builder.Services.AddScoped<IPaymentService, AlifService>(); 
builder.Services.AddControllers();

var app = builder.Build();

// 4. CORS ni yoqish (app.Run() dan oldin bo'lishi shart!)
app.UseCors("AllowAll");

// 5. Statik fayllar va Routing
app.UseDefaultFiles(); 
app.UseStaticFiles();  
app.MapControllers();

// 6. SignalR Hub ni ulash
app.MapHub<OrderHub>("/orderHub");

app.Run();