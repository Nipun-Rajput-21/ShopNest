# TODO - Online Order only (remove card)

- [x] Update `frontend/src/pages/Checkout.jsx` to remove Card payment option and COD option.
- [x] Make "Online Order" place the order immediately after shipping address inputs (no payment step UI).
- [x] Ensure the order request hits `POST /api/orders` with `paymentMethod: "Online"`.
- [x] (If required) Remove unused card-related state/UI to avoid React errors.

- [x] Verify build/compile and test the checkout flow.

