import mongoose, { Model, Schema, Types } from "mongoose";

export interface IBooking {
    userId: Types.ObjectId;
    movieId: Types.ObjectId;
    ticketsPerUser: number;
    totalAmount: number;
    bookingStatus: "confirmed" | "cancelled";
    createdAt: Date;
}

const bookingScheme = new mongoose.Schema<IBooking>({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    movieId: {
        type: Schema.Types.ObjectId,
        ref: "Movie",
        required: true
    },

    ticketsPerUser: {
        type: Number,
        required: true,
        min: 1,
        max: 10
    },

    totalAmount: {
        type: Number,
        required: true,
        min: 0
    },

    bookingStatus: {
        type: String,
        enum: ["confirmed", "cancelled"],
        default: "confirmed" 
    }
}, { timestamps: true })

const Booking = (mongoose.models.Booking as Model<IBooking>) || mongoose.model("Booking", bookingScheme);
export default Booking;
