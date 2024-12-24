
const { DeletePlaylistService } = require('../../service/Playlist/Delete-playlist-service')


module.exports.DeletePlaylist = async (req, res) => {
  const { PlaylistID } = req.body;
  const UserID = req.user._id
  try {
    const deletedPlaylist = await DeletePlaylistService(UserID, PlaylistID);
    res.status(200).send(deletedPlaylist)
  } catch (err) {
    return res.status(500).send(err.message);
  }
};

