import mongoose from 'mongoose'

const TransactionSchema = new mongoose.Schema({
  buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  song: { type: mongoose.Schema.Types.ObjectId, ref: 'Song', required: true },
  shares: { type: Number, required: true },
  pricePerShare: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  type: { type: String, enum: ['buy', 'sell'], default: 'buy' },
  status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'completed' },
  createdAt: { type: Date, default: Date.now }
})

TransactionSchema.index({ buyer: 1, createdAt: -1 })
TransactionSchema.index({ song: 1 })

export default mongoose.models.Transaction || mongoose.model('Transaction', TransactionSchema)
