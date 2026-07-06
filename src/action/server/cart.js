"use server"

import { authOptions } from "@/lib/authOptions";
import { collections, dbConnect } from "@/lib/dbConnect"
import { ObjectId } from "mongodb";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { cache } from "react";


const cartCollection = dbConnect(collections.CART);

export const handleCart = async (productId) => {
    const { user } = await getServerSession(authOptions);
    if (!user) return { success: false }

    // find the product in cart
    const query = { email: user?.email, productId: productId}
    const isExist = await cartCollection.findOne(query)
    // if  exist update the product
    if (isExist) {
        const updateInfo = {
            $inc: {
                quantity: 1,
            }
        }
        const result = await cartCollection.updateOne(query, updateInfo)
        return { success: Boolean(result.modifiedCount) }
    } else {
        // if not exist insert the product
        const product = await dbConnect(collections.PRODUCTS).findOne({_id: new ObjectId(productId)})
        const newData = {
            userName: user?.name,
            email: user?.email,
            productId: product?._id,
            image: product?.image,
            title: product?.title,
            quantity: 1, 
            price: Math.round(product.price - (product.price * product.discount) / 100)
        }
        const result = await cartCollection.insertOne(newData)
        return { success: result.acknowledged };
    }

}   

export const getCart = cache(async()=>{
    const { user } = await getServerSession(authOptions);
    if (!user) return [];

    const query = {email: user?.email}
    const result = await cartCollection.find(query).toArray();
    return result;
})

export const deleteCartItem = async(id)=>{
    const { user } = await getServerSession(authOptions);
    if (!user) return {success: false};

    if(id?.length != 24) return {success: false};

    const query = {_id: new ObjectId(id), email: user?.email}
    const result = await cartCollection.deleteOne(query);

    // if(Boolean(result.deletedCount)){
    //     revalidatePath("/cart")
    // }
    
    return {success: Boolean(result.deletedCount)}
}

export const increaseItemDB = async(id, quantity)=>{
    const { user } = await getServerSession(authOptions);
    if (!user) return {success: false};

    if(quantity > 10) {
        return {success: false , message: "You can't add 10 products at a time"}
    }
    const query = {_id: new ObjectId(id), email: user?.email}

    const updateInfo = {
            $inc: {
                quantity: 1,
            }
        }
    const result = await cartCollection.updateOne(query, updateInfo);
    return {success: Boolean(result.modifiedCount)}
}

export const decreaseItemDB = async(id, quantity)=>{
    const { user } = await getServerSession(authOptions);
    if (!user) return {success: false};

    if(quantity <= 1) {
        return {success: false , message: "You can't add 10 products at a time"}
    }
    const query = {_id: new ObjectId(id), email: user?.email}

    const updateInfo = {
            $inc: {
                quantity: -1,
            }
        }
    const result = await cartCollection.updateOne(query, updateInfo);
    return {success: Boolean(result.modifiedCount)}
}

export const clearCart = async()=>{
    const { user } = (await getServerSession(authOptions)) || {};
    if (!user) return {success: false};

    const query = {email: user?.email}
    const result = await cartCollection.deleteMany(query);
    return result;
}