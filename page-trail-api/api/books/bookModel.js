import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const BookSchema = new Schema({
  title: { type: String, require: true },
  author: { type: String, required: true },
  description: String,
  image_url: String,
  read: Boolean,
  reading: Boolean,
  created_at: Date,
  updated_at: Date,
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
});

const readValidator = (read) => {
  return read != true;
}
BookSchema.path("read").validate(readValidator);

export default mongoose.model('Book', BookSchema);