namespace M05_Express.Services;

public class PaymeService : IPaymentService
{
    public async Task<string> CreatePayment(decimal amount, int orderId)
    {
        await Task.CompletedTask;

       
        return $"https://checkout.payme.uz/pay?amount={amount}&orderId={orderId}";
    }
}