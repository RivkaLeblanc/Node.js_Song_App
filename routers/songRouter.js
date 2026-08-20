const express = require('express');
const router = express.Router();
const songController = require('../controllers/songController');
const {protect, isAdmin } = require('../middleware/authMiddleware');
const {checkSongExists} = require('../middleware/songMiddleware');

router.get('/', protect, songController.getAllSongs);
router.get('/addSong', protect, isAdmin, songController.getAddSong);
router.post('/addSong',protect, isAdmin, songController.addSong);
router.get('/spotify/search', protect, isAdmin, songController.searchSpotify);
router.get('/edit/:id', protect, isAdmin, checkSongExists, songController.getEditSong);
router.post('/edit/:id', protect, isAdmin, checkSongExists, songController.updateSong);
router.post('/delete/:id', protect, isAdmin, checkSongExists, songController.deleteSong);
router.post('/:id/favorite', protect, checkSongExists, songController.toggleFavorite);
router.get('/:id', protect, checkSongExists, songController.getSongById);



module.exports = router;