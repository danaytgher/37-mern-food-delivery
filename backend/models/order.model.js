import mongoose from "mongoose";

const restaurantOrderSchema = new mongoose.Schema(
  {
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
    },

    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },

        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
      },
    ],

    // Restaurant order status
    status: {
      type: String,
      enum: [
        "Pending",
        "Preparing",
        "Out for Delivery",
        "Delivered",
        "Cancelled",
      ],
      default: "Pending",
    },
  },
  { _id: false }
);


const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },


    restaurants: [restaurantOrderSchema],


    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },


    deliveryAddress: {
      street: {
        type: String,
        required: true,
      },

      city: {
        type: String,
        required: true,
      },

      state: {
        type: String,
        required: true,
      },

      zipCode: {
        type: String,
        required: true,
      },

      country: {
        type: String,
        required: true,
      },
    },


    // CHAPA PAYMENT
    paymentMethod: {
      type: String,
      enum: ["Chapa"],
      default: "Chapa",
    },


    // Unique reference sent to Chapa
    tx_ref: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },


    // Returned by Chapa after successful payment
    chapaReference: {
      type: String,
      default: "",
    },


    // Payment status from Chapa
    paymentStatus: {
      type: String,
      enum: [
        "pending",
        "success",
        "failed",
      ],
      default: "pending",
    },


    // Main order status
    orderStatus: {
      type: String,
      enum: [
        "Pending",
        "Preparing",
        "Out for Delivery",
        "Delivered",
        "Cancelled",
      ],
      default: "Pending",
    },


    deliveryTime: {
      type: Number,
    },
  },
  {
    timestamps: true,
  }
);


export default mongoose.model("Order", orderSchema);