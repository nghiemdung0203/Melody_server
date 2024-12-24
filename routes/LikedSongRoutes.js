const express = require('express');
const router = express.Router();
const LikedSong = require('.././controllers/song/LikedSong');
const verifyToken = require('../middleware/auth');



router.get('/getLikedSong', verifyToken, LikedSong.getLikedSong)
router.post('/LikedSong', verifyToken, LikedSong.LikedSong)
router.post('/disLikeSong', verifyToken, LikedSong.disLikedSong);
module.exports = router;