const Playlist = require("../../models/Playlist");
const PlaylistSong = require("../../models/PlaylistSong");

const RemoveSongFromPlaylistService = async (UserID, PlaylistID, SongID) => {
    try {
        const playlist = await Playlist.findById({ _id: PlaylistID, AuthorID: UserID })
        if (playlist) {
            const playlistSongs = await PlaylistSong.findOneAndRemove({ PlaylistID: PlaylistID, SongID: SongID });
            return playlistSongs;
        } else {
            throw new Error("Playlist hoặc bài hát không tồn tại");
        }
        
    } catch (error) {
        throw new Error(error.message);
    }
}

module.exports = { RemoveSongFromPlaylistService };