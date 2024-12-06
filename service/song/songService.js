const Songs = require("../../models/Songs");
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const jsmediatags = require('jsmediatags');
const iconv = require('iconv-lite');
const Genre = require("../../models/Genre");
const cloudinary = require('../../controllers/song/cloudinary')
const getSongById = async (SongId) => {
    try {
        const song = await Songs.findById(SongId);
        return song;
    } catch (error) {
        throw new Error(error.message);
    }
};

const getSongsByAuthor = async (postmanId) => {
    try {
        const result = await Songs.find({ Postman: postmanId });
        return result.map((song) => ({
            id: song._id,
            title: song.titleSong,
            artist: song.Author,
            artwork: song.Thumbnail,
            url: song.url,
        }));
    } catch (error) {
        throw new Error(error.message); // Re-throw for controller to handle
    }
};

const processTrackInfo = async (file) => {
    const mp3Path = file.path;
    const originalnameBuffer = Buffer.from(file.originalname, "binary");
    const originalname = iconv.decode(originalnameBuffer, "utf-8");
    const thumbnailDir = "thumbnails";
    const thumbnailPath = path.join(thumbnailDir, `${originalname}.png`);

    if (!fs.existsSync(thumbnailDir)) {
        fs.mkdirSync(thumbnailDir);
    }

    return new Promise((resolve, reject) => {
        jsmediatags.read(mp3Path, {
            onSuccess: async (tag) => {
                const artist = tag.tags.artist || "Unknown Artist";
                const album = tag.tags.album || "Unknown Album";
                const title = tag.tags.title || originalname.replace(/\.[^/.]+$/, "");
                const genre = tag.tags.genre || "Unknown";
                const picture = tag.tags.picture;
                let thumbnail;
                try {
                    if (!tag.tags.picture) {
                        thumbnail = 'https://res.cloudinary.com/dfsucyg30/image/upload/v1731657017/fs96uiyzv6gnkn0xawx3.png'
                    } else {
                        const pictureData = Buffer.from(picture.data);
                        await sharp(pictureData).resize(100, 100).toFile(thumbnailPath);
                        const cloudinaryResult = await cloudinary.uploader.upload(thumbnailPath);
                        thumbnail = cloudinaryResult.secure_url;
                    }

                    fs.unlinkSync(thumbnailPath);
                    let genreDocument = await Genre.findOne({ Genre: genre });
                    if (!genreDocument) {
                        genreDocument = new Genre({ Genre: genre });
                        await genreDocument.save();
                    }

                    const newSong = new Songs({
                        titleSong: title,
                        Thumbnail: thumbnail,
                        Author: artist,
                        Genre: genreDocument._id,
                    }).populate("Genre");
                    console.log(newSong)
                    resolve(newSong);
                } catch (error) {
                    reject(error);
                }
            },
            onError: (error) => reject(new Error("Error reading MP3 file: " + error.message)),
        });
    });
};

const uploadSongService = async ({ title, artist, thumbnail, genre, postmanId }, file) => {
    const now = new Date();
    const mp3Path = file.path;


    try {
        const mp3Upload = await cloudinary.uploader.upload(mp3Path, {
            resource_type: "video",
            format: "mp3",
            public_id: title,
        });
        console.log(`mp3Upload: ${mp3Upload}`)
        const findGenre = await Genre.findOne({ Genre: genre });

        const newSong = new Songs({
            titleSong: title,
            Thumbnail: thumbnail,
            url: mp3Upload.secure_url,
            Author: artist,
            Postman: postmanId,
            Genre: findGenre._id,
            CreateAt: now,
        });

        const savedSong = await newSong.save();
        console.log(`SavedSong: ${savedSong}`)
        return savedSong;
    } catch (error) {
        throw new Error(error.message);
    }
}

const searchSongService = async (SongName) => {
    try {
        const SearchingSong = await Songs.find({
            titleSong: { $regex: SongName, $options: 'i' },
        });
        return SearchingSong;
    } catch (err) {
        throw new Error('Error while searching for song');
    }
}

const getTopTracksService = async () => {
    try {
        const topTracks = await Songs.find()
            .sort({ listenCount: -1 })
            .limit(10)
            .select("titleSong listenCount url Thumbnail Author Genre");
        return topTracks;
    } catch (err) {
        throw new Error('Error while fetching top tracks');
    }
};

const listenCount = async (songId) => {
    try {
        const updatedSong = await Songs.findByIdAndUpdate(
            songId,
            { $inc: { PlayCount: 1 } },
            { new: true }
        );

        if (!updatedSong) {
            throw new Error('Song not found');
        }
    } catch (error) {
        console.error('Error updating PlayCount:', error.message);
        throw error;
    }
};

module.exports = {
    getSongById,
    getSongsByAuthor,
    processTrackInfo,
    uploadSongService,
    searchSongService,
    getTopTracksService,
    listenCount
};