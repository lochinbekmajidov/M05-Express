using Stripe;
using Stripe.Checkout;

namespace M05_Express.Services;

public class StripePaymentService : IPaymentService
{
    public async Task<string> CreatePayment(decimal amount, int orderId)
    {
        StripeConfiguration.ApiKey = "YOUR_STRIPE_SECRET_KEY";

        var options = new SessionCreateOptions
        {
            PaymentMethodTypes = new List<string> { "card" },
            LineItems = new List<SessionLineItemOptions>
            {
                new SessionLineItemOptions
                {
                    Quantity = 1,
                    PriceData = new SessionLineItemPriceDataOptions
                    {
                        Currency = "usd",
                        UnitAmount = (long)(amount * 100),
                        ProductData = new SessionLineItemPriceDataProductDataOptions
                        {
                            Name = $"Order #{orderId}"
                        }
                    }
                }
            },
            Mode = "payment",
            SuccessUrl = "https://localhost:5001/success",
            CancelUrl = "https://localhost:5001/cancel"
        };

        var service = new SessionService();
        Session session = await service.CreateAsync(options);

        return session.Url;
    }
}