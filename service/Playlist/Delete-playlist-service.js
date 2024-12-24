
const Playlist = require("../../models/Playlist");
const PlaylistSong = require("../../models/PlaylistSong");

const DeletePlaylistService = async (UserID, PlaylistID) => {
    try {
        const deletePlaylist = await Playlist.findOneAndDelete({_id: PlaylistID,  AuthorID: UserID});
        if (deletePlaylist) {
            await PlaylistSong.findByIdAndDelete({PlaylistID})
        }
        return deletePlaylist;
    } catch (error) {
        throw new Error(error.message);
    }
}

module.exports = { DeletePlaylistService }