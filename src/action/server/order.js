"use server"
import { authOptions } from "@/lib/authOptions";
import { collections, dbConnect } from "@/lib/dbConnect";
import { getServerSession } from "next-auth";
import { clearCart, getCart } from "./cart";
import { sendEmail } from "@/lib/sendEmail";
import { invoiceTemplate } from "@/lib/invoiceTemplate";



const orderCollection = dbConnect(collections.ORDER);

export const createOrder = async (payload) => {
    const { user } = (await getServerSession(authOptions)) || {};
    if (!user) return { success: false }

    const cart = await getCart()
    if (!cart.length) return { success: false }

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const orderInfo = {
        createdAt: new Date().toISOString(),
        items: cart,
        totalPrice,
        ...payload
    }

    const result = await orderCollection.insertOne(orderInfo)
    if (Boolean(result.insertedId)) {
        await clearCart();

        await sendEmail({
            to: payload.email,
            subject: "Your Order Invoice",
            html: invoiceTemplate(orderInfo),
        });
    }

    return { success: Boolean(result.insertedId) };

}