const express = require('express');
const songRoutes = require('../controllers/song/getSongs');
const router = express.Router();
const multer = require('multer');
const verifyToken = require('../middleware/auth');
const upload = multer({ dest: 'uploads/' });


router.get('/SpecSong', songRoutes.getSpecifySong)
router.get('/uploadedSong', verifyToken, songRoutes.getUploadedSongs)
router.post('/createSong', upload.single('song'), songRoutes.getTrackInfo)
router.post('/uploadSong', upload.single('song'), verifyToken, songRoutes.uploadSong)
router.post('/SearchSong', songRoutes.SearchSong)
router.get('/getTopTrack', songRoutes.getTopTrack)
router.put('/listCount', songRoutes.listenCount)

module.exports = router;