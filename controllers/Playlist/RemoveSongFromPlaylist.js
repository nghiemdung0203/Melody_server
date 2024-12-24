const PlaylistSong = require("../../models/PlaylistSong");

module.exports.RemoveSongFromPlaylist = async (req, res) => {
    const { PlaylistID, SongID } = req.body;
    const UserID = req.user._id;
    try {
        const playlistSongs = await RemoveSongFromPlaylistService(UserID, PlaylistID, SongID);
        return res.status(200).send(playlistSongs)
    } catch (error) {
        return res.status(500).send(error);
    }
}