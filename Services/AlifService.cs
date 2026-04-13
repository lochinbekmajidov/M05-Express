using M05_Express.Services;

namespace M05_Express.Services;

public class AlifService : IPaymentService {
    public async Task<string> GetPaymentUrl(decimal amount, int orderId) {
        await Task.CompletedTask;
        // Bank bilan integratsiya logikasi shu yerda bo'ladi
        return $"https://alif.mobi/pay?amount={amount}&id={orderId}";
    }
}