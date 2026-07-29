import axios from "axios";
import Order from "../models/order.model.js";
import Cart from "../models/cart.model.js";

export const chapaWebhook = async (req, res) => {
  try {
    const { tx_ref } = req.body;

    if (!tx_ref) {
      return res.status(400).json({
        success: false,
        message: "Transaction reference is missing",
      });
    }

    // Verify payment with Chapa
    const response = await axios.get(
      `https://api.chapa.co/v1/transaction/verify/${tx_ref}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}`,
        },
      }
    );

    const payment = response.data;

    if (
      payment.status === "success" &&
      payment.data.status === "success"
    ) {
      // Find order
      const order = await Order.findOne({ tx_ref: tx_ref });

      if (!order) {
        return res.status(404).json({
          success: false,
          message: "Order not found",
        });
      }

      // Update order
      order.paymentStatus = "success";
      order.orderStatus = "Preparing";
      await order.save();

      // Delete cart
      await Cart.deleteOne({ user: order.user });

      console.log("✅ Payment verified");
      console.log("🛒 Cart deleted");

      return res.status(200).json({
        success: true,
        message: "Payment verified successfully",
      });
    }

    // Payment failed
    const order = await Order.findOne({ txRef: tx_ref });

    if (order) {
      order.paymentStatus = "failed";
      order.orderStatus = "Cancelled";
      await order.save();
    }

    return res.status(400).json({
      success: false,
      message: "Payment failed",
    });
  } catch (error) {
    console.error("❌ Chapa Webhook Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};