using M05_Express.Services;

var builder = WebApplication.CreateBuilder(args);

// Controllerlarni qo'shish
builder.Services.AddControllers();
// To'lov servislarini ulash
builder.Services.AddScoped<IPaymentService, AlifService>();

var app = builder.Build();

app.UseDefaultFiles(); // index.html ni avtomatik topadi
app.UseStaticFiles();  // wwwroot dan fayllarni o'qiydi

app.MapControllers();
app.Run();