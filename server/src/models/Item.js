import mongoose from "mongoose";

const ItemSchema = new mongoose.Schema(
  {
    kind: {
      type: String,
      enum: ["component", "block", "section", "template"],
      required: true,
      index: true,
    },
    id: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, default: "" },
    html: { type: String, default: "" },
    reactCode: { type: String, default: "" },
    createdBy: { type: String, default: "admin" },
  },
  { timestamps: true }
);

ItemSchema.index({ kind: 1, id: 1 }, { unique: true });

export const Item = mongoose.model("Item", ItemSchema);
