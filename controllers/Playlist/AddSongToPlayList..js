
const { AddSongToPlaylistService } = require("../../service/Playlist/Add-song-to-playlist-service");

module.exports.AddSongToPlaylist = async (req, res) => {
  const { PlaylistID, SongID } = req.body;
  const UserID = req.user._id

  try {
    const addedSong = await AddSongToPlaylistService(UserID, PlaylistID, SongID);
    return res.status(200).send(addedSong);
  } catch (error) {
    return res.status(500).json(error.message);
  }
};