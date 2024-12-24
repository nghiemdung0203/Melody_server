const Playlist = require("../../models/Playlist");
const { CreatePlaylistService } = require("../../service/Playlist/Create-playlist-service");

module.exports.CreatePlaylist = async (req, res) => {
  const reqData = {
    AuthorID: req.user._id,
    ...req.body
  }
  try {
    const createdPlaylist = await CreatePlaylistService(reqData);
    res.status(200).send(createdPlaylist);
  } catch (err) {
    res.status(500).send(err.message);
  }
};
