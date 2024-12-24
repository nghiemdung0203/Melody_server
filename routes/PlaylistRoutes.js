const express = require("express");
const router = express.Router();
const { CreatePlaylist } = require("../controllers/Playlist/CreatePlaylist");
const { DeletePlaylist } = require("../controllers/Playlist/DeletePlaylist");
const { AddSongToPlaylist } = require("../controllers/Playlist/AddSongToPlayList.");
const { RemoveSongFromPlaylist } = require("../controllers/Playlist/RemoveSongFromPlaylist");
const { GetPlaylist } = require("../controllers/Playlist/GetPlaylist");
const { GetSongFromPlaylist } = require("../controllers/Playlist/GetSongFromPlaylist");
const verifyToken = require('../middleware/auth')

router.post("/CreatedPlaylist", verifyToken, CreatePlaylist);
router.post("/DeletePlaylist", verifyToken, DeletePlaylist);
router.post("/AddSongToPlaylist", verifyToken, AddSongToPlaylist);
router.post("/RemoveSongFromPlaylist", verifyToken, RemoveSongFromPlaylist);
router.get("/GetPlaylist", verifyToken, GetPlaylist);
router.get("/GetSongFromPlaylist", verifyToken, GetSongFromPlaylist);

module.exports = router;
