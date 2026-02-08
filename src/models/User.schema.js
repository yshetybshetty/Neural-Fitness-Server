const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema({
  phone: {
    type: String,
    required: true,
    unique: true
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  goal: {
    type: String,
    enum: ['muscle_gain', 'fat_loss', 'endurance', 'healthy_lifestyle', 'productivity', 'other'],
    required: true 
  },
  profile: {
    age: {
        type: Number,
        required: true
    },
    height: {
        type: Number,
        required: true
    },
    weight: {
        type: Number,
        required: true
    },
    gender: {
        type: String,
        enum: ['male', 'female', 'other'],
        required: true
    },
    activityLevel: {
        type: String,
        enum: ['sedentary', 'lightly_active', 'moderately_active', 'very_active', 'extra_active'],
        required: true
    },
    foodPreference: {
        type: String,
        enum: ['vegetarian', 'vegan', 'non_vegetarian', 'other'],
        required: true
    }
  }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);