const Song = require("../models/songModel");
const User = require("../models/userModel");
const { searchTracks } = require('../services/spotifyService');

exports.getAllSongs = async (req, res) => {
    try {
        const { q = '', genre = '', favorites = '' } = req.query;
        const filters = {};
        if (q.trim()) {
            const search = new RegExp(q.trim(), 'i');
            filters.$or = [{ song_name: search }, { artist: search }];
        }
        if (genre) filters.genre = genre;
        const user = await User.findById(req.user.userId).select('favoriteSongs');
        if (favorites === 'true') {
            filters._id = { $in: user ? user.favoriteSongs : [] };
        }
        const songs = await Song.find(filters).sort({ song_name: 1 });
        const isAdmin = req.user && req.user.role === 'admin';
        const genres = await Song.distinct('genre');
        const favoriteIds = (user ? user.favoriteSongs : []).map(id => id.toString());
        res.render('songs', { songs, isAdmin, q, genre, favorites, genres, favoriteIds });
    } catch (error) {
        res.status(500).render('error', { statusCode: 500, message: 'Unable to load songs.' });
    }
};

exports.addSong = async (req,res) => {
    try{
        const { song_name, artist, lyrics, about, youtube_link, spotify_link, picture, genre, year } = req.body;
        const newSong = new Song({song_name, artist, lyrics, about, youtube_link, spotify_link, picture, genre, year});
        await newSong.save();
        res.redirect('/songs');
    }catch (error) {
        res.status(400).render('add-song', { errorMessage: error.message });
    }
};
exports.getAddSong = (req, res) => {
    res.render('add-song', { errorMessage: undefined });
};

exports.getSongById = async (req, res) => {
    const song = req.song;
    const isAdmin = req.user && req.user.role === 'admin';
    const user = await User.findById(req.user.userId).select('favoriteSongs');
    const isFavorite = Boolean(user && user.favoriteSongs.some(id => id.toString() === song._id.toString()));
    res.render('songDetails', { song, isAdmin, isFavorite });
};

exports.deleteSong = async (req, res) => {
    try {
        await Song.findByIdAndDelete(req.params.id);
        res.redirect('/songs');
    } catch (error) {
        res.status(500).render('error', { statusCode: 500, message: 'Unable to delete this song.' });
    }
};

exports.getEditSong = async (req, res) => {
    const song = req.song;
    res.render('edit-song', { song });
};

exports.updateSong = async (req, res) => {
    try {
        const { song_name, artist, lyrics, about, youtube_link, spotify_link, picture, genre, year } = req.body;
        const song = req.song;
        song.song_name = song_name;
        song.artist = artist;
        song.lyrics = lyrics;
        song.about = about;
        song.youtube_link = youtube_link;
        song.spotify_link = spotify_link;
        song.picture = picture;
        song.genre = genre;
        song.year = year;
        await song.save();
        res.redirect(`/songs/${song._id}`);
    } catch (error) {
        res.status(400).render('edit-song', { song, errorMessage: error.message });
    }
};

exports.toggleFavorite = async (req, res) => {
    const user = await User.findById(req.user.userId);
    const songId = req.params.id;
    const index = user.favoriteSongs.findIndex(id => id.toString() === songId);
    if (index === -1) user.favoriteSongs.push(songId);
    else user.favoriteSongs.splice(index, 1);
    await user.save();
    res.redirect(req.get('Referrer') || '/songs');
};

exports.searchSpotify = async (req, res) => {
    try {
        const tracks = await searchTracks(req.query.q);
        res.json({ tracks });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};