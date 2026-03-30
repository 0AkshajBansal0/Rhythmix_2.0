import mongoose from 'mongoose'

const SongSchema = new mongoose.Schema({
  title: { type: String, required: true },
  artist: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  genre: { type: String, required: true },
  description: { type: String, default: '' },
  audioUrl: { type: String, required: true },
  coverUrl: { type: String, required: true },
  duration: { type: Number, default: 0 },
  streamCount: { type: Number, default: 0 },
  tags: [String],
  mood: { type: String, default: '' },
  nft: {
    isAvailable: { type: Boolean, default: false },
    totalShares: { type: Number, default: 100 },
    availableShares: { type: Number, default: 100 },
    pricePerShare: { type: Number, default: 0 },
    owners: [{
      user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      shares: Number,
      purchasePrice: Number,
      purchaseDate: { type: Date, default: Date.now }
    }]
  },
  status: { type: String, enum: ['draft', 'published', 'review', 'deleted'], default: 'draft' },
  createdAt: { type: Date, default: Date.now }
})

SongSchema.index({ title: 'text', genre: 1 })
SongSchema.index({ artist: 1 })
SongSchema.index({ status: 1, streamCount: -1 })

export default mongoose.models.Song || mongoose.model('Song', SongSchema)
