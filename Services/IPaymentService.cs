namespace M05_Express.Services;

public interface IPaymentService {
    Task<string> GetPaymentUrl(decimal amount, int orderId);
}