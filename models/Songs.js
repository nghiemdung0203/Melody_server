
const mongoose = require("mongoose");

const songSchema = new mongoose.Schema({
  titleSong: { type: "String", required: true },
  url: { type: "String", required: true },
  Thumbnail: { type: "String", default: "" },
  Author: { type: "String", default: "unknown" },
  Postman: {type: mongoose.Schema.Types.ObjectId, ref: 'User'},
  PlayCount: { type: "Number", default: 0 },
  Genre: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Genre',
    default: null
  },
  CreateAt: { type: "Date", required: true },
  UpdateAt: { type: "Date" },
});

module.exports = mongoose.model("Song", songSchema);
