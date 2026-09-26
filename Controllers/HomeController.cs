using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using M05_Express.Data; 
using M05_Express.Models;

namespace M05_Express.Controllers
{
    public class HomeController : Controller
    {
        private readonly ApplicationDbContext _context;

      
        public HomeController(ApplicationDbContext context)
        {
            _context = context;
        }

       
        public async Task<IActionResult> Index()
        {
           
            var products = await _context.Products.ToListAsync();
           

          
            if (products == null)
            {
                products = new List<Product>();
            }
            
            
            return View(products);
        }

        
        [HttpGet]
        public async Task<IActionResult> FilterByCategory(string tag)
        {
            if (string.IsNullOrEmpty(tag) || tag == "ALL")
            {
                return RedirectToAction(nameof(Index));
            }

            var filteredProducts = await _context.Products
                .Where(p => p.Tag == tag)
                .ToListAsync();

            return View("Index", filteredProducts);
        }

        public IActionResult Privacy()
        {
            return View();
        }
    }
}