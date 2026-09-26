using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace M05_Express.Migrations
{

    public partial class SeedThirtyProducts : Migration
    {
     
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "Desc", "Img", "Name", "Price", "Tag" },
                values: new object[] { "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food1.jpg", "Klassik burger", 15500m, "BURGER" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "Desc", "Img", "Name", "Price", "Tag" },
                values: new object[] { "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food2.jpg", "Maxsus lavash", 16000m, "LAVASH" });

            migrationBuilder.InsertData(
                table: "Products",
                columns: new[] { "Id", "Desc", "Img", "Name", "Price", "Tag" },
                values: new object[,]
                {
                    { 3, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food3.jpg", "Pishloqli pizza", 16500m, "PIZZA" },
                    { 4, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food4.jpg", "Achchiq shashlik", 17000m, "SHASHLIK" },
                    { 5, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food5.jpg", "Gigant ichimlik", 17500m, "DRINK" },
                    { 6, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food6.jpg", "Mini burger", 18000m, "BURGER" },
                    { 7, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food7.jpg", "Klassik lavash", 18500m, "LAVASH" },
                    { 8, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food8.jpg", "Maxsus pizza", 19000m, "PIZZA" },
                    { 9, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food9.jpg", "Pishloqli shashlik", 19500m, "SHASHLIK" },
                    { 10, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food0.jpg", "Achchiq ichimlik", 20000m, "DRINK" },
                    { 11, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food1.jpg", "Gigant burger", 20500m, "BURGER" },
                    { 12, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food2.jpg", "Mini lavash", 21000m, "LAVASH" },
                    { 13, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food3.jpg", "Klassik pizza", 21500m, "PIZZA" },
                    { 14, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food4.jpg", "Maxsus shashlik", 22000m, "SHASHLIK" },
                    { 15, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food5.jpg", "Pishloqli ichimlik", 22500m, "DRINK" },
                    { 16, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food6.jpg", "Achchiq burger", 23000m, "BURGER" },
                    { 17, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food7.jpg", "Gigant lavash", 23500m, "LAVASH" },
                    { 18, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food8.jpg", "Mini pizza", 24000m, "PIZZA" },
                    { 19, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food9.jpg", "Klassik shashlik", 24500m, "SHASHLIK" },
                    { 20, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food0.jpg", "Maxsus ichimlik", 25000m, "DRINK" },
                    { 21, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food1.jpg", "Pishloqli burger", 25500m, "BURGER" },
                    { 22, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food2.jpg", "Achchiq lavash", 26000m, "LAVASH" },
                    { 23, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food3.jpg", "Gigant pizza", 26500m, "PIZZA" },
                    { 24, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food4.jpg", "Mini shashlik", 27000m, "SHASHLIK" },
                    { 25, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food5.jpg", "Klassik ichimlik", 27500m, "DRINK" },
                    { 26, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food6.jpg", "Maxsus burger", 28000m, "BURGER" },
                    { 27, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food7.jpg", "Pishloqli lavash", 28500m, "LAVASH" },
                    { 28, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food8.jpg", "Achchiq pizza", 29000m, "PIZZA" },
                    { 29, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food9.jpg", "Gigant shashlik", 29500m, "SHASHLIK" },
                    { 30, "Mazali va issiq fastfud, yuqori sifatli mahsulotlardan tayyorlangan.", "/images/food0.jpg", "Mini ichimlik", 30000m, "DRINK" }
                });
        }

        
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 3);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 6);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 7);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 8);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 9);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 10);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 11);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 12);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 13);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 14);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 15);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 16);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 17);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 18);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 19);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 20);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 21);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 22);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 23);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 24);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 25);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 26);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 27);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 28);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 29);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 30);

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "Desc", "Img", "Name", "Price", "Tag" },
                values: new object[] { "Klassik qiyma va mazali ziravorlar", "/images/shashlik.jpg", "Qiyma Shashlik", 18000m, "SHASHLIK" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "Desc", "Img", "Name", "Price", "Tag" },
                values: new object[] { "Muzdek salqinlantiruvchi ichimlik", "/images/cola.jpg", "Coca-Cola 1.5L", 15000m, "DRINK" });
        }
    }
}
