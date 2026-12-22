import mongoose, { Model, Types } from "mongoose";

export interface IBooking {
    userId: {
        _id: Types.ObjectId;
        name: string;
        email: string;
    };
    movieId: {
        _id: Types.ObjectId;
        title: string;
        image: string;
    };
    ticketsPerUser: number;
    totalAmount: number;
    bookingStatus: "confirmed" | "cancelled";
    createdAt: Date;
}

const bookingScheme = new mongoose.Schema<IBooking>({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    movieId: {
        type: mongoose.Schema.Types.ObjectId,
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
