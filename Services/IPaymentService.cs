namespace M05_Express.Services;

public interface IPaymentService
{
    Task<string> CreatePayment(decimal amount, int orderId);
}