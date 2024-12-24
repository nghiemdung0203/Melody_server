const Playlist = require("../../models/Playlist");
const PlaylistSong = require("../../models/PlaylistSong");
const Songs = require("../../models/Songs");

const AddSongToPlaylistService = async (UserID, PlaylistID, SongID) => {
    try {
        // Accurrate playlistID and UserID
        const playlist = await Playlist.findOne({ _id: PlaylistID, AuthorID: UserID });
        const song = await Songs.findById(SongID);

        if (!playlist || !song) {
            throw new Error("Playlist hoặc bài hát không tồn tại");
        }

        // Check if the song is already in the playlist.
        const existingEntry = await PlaylistSong.findOne({ PlaylistID, SongID });
        if (existingEntry) {
            return { message: "Bài hát đã thuộc về playlist này" };
        }

        // Add the song to the playlist.
        const playlistSong = new PlaylistSong({
            PlaylistID,
            SongID,
            CreatedAt: new Date(),
        });

        await playlistSong.save();

        return { message: "Thêm bài hát vào playlist thành công" };
    } catch (error) {
        throw new Error(error.message);
    }
};

module.exports = {
    AddSongToPlaylistService,
};
