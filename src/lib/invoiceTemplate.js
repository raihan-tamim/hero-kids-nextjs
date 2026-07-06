export const invoiceTemplate = (order) => `
<h2>Thanks for your order!</h2>

<p>Hello ${order.name},</p>

<p>Your order has been confirmed.</p>

<table border="1" cellpadding="8" cellspacing="0">
<tr>
<th>Product</th>
<th>Qty</th>
<th>Price</th>
</tr>

${order.items
        .map((item) => `
<tr>
<td>${item.title}</td>
<td>${item.quantity}</td>
<td>$${item.price}</td>
</tr>
`
        )
        .join("")}

</table>

<h3>Total: $${order.totalPrice}</h3>

<p>Delivery Address:</p>

<p>${order.address}</p>

<p>Thank you ❤️</p>
`;