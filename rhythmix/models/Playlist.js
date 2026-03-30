import mongoose from 'mongoose'

const PlaylistSchema = new mongoose.Schema({
  name: { type: String, required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  songs: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Song' }],
  coverUrl: { type: String, default: '' },
  description: { type: String, default: '' },
  isPublic: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
})

PlaylistSchema.index({ owner: 1 })

export default mongoose.models.Playlist || mongoose.model('Playlist', PlaylistSchema)
