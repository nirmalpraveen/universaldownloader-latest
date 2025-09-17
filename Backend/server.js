
import express from 'express';
import cors from 'cors';
// import ytdl from 'ytdl-core';
import instagramGetUrl from 'instagram-url-direct';
import fetch from 'node-fetch';

const app = express();
app.use(cors());
app.use(express.json());

// Youtube streaming download endpoint using yt-dlp

import { YtDlp } from 'ytdlp-nodejs';

const ytdlp = new YtDlp();
app.get('/api/youtube/download', async (req, res) => {
	const { url } = req.query;
	console.log(`[YOUTUBE-DOWNLOAD] Streaming request for URL: ${url}`);
	if (!url || !/^https:\/\/(www\.)?youtube\.com\/.+/.test(url)) {
		console.log('[YOUTUBE-DOWNLOAD] Invalid YouTube URL');
		return res.status(400).json({ error: 'Invalid YouTube URL' });
	}
	try {
		const info = await ytdlp.getInfoAsync(url);
		const title = (info.title || 'video').replace(/[^a-zA-Z0-9-_ ]/g, '');
		res.header('Content-Disposition', `attachment; filename="${title}.mp4"`);
		const stream = ytdlp.stream(url, { filter: 'audioandvideo' });
	stream.pipe(res);
	} catch (err) {
		console.error('[YOUTUBE-DOWNLOAD][ytdlp-nodejs] Error:', err);
		if (!res.headersSent) res.status(500).json({ error: 'Failed to download YouTube video' });
	}
});




// Instagram download endpoint
app.get('/api/instagram', async (req, res) => {
	const { url } = req.query;
	console.log(`[INSTAGRAM] Request received for URL: ${url}`);
	try {
		const result = await instagramGetUrl(url);
		if (result && result.url_list && result.url_list.length > 0) {
			console.log(`[INSTAGRAM] Download link sent: ${result.url_list[0]}`);
			res.json({ downloadUrl: result.url_list[0] });
		} else {
			console.log('[INSTAGRAM] No downloadable video found');
			res.status(404).json({ error: 'No downloadable video found' });
		}
	} catch (err) {
		console.error('[INSTAGRAM] Error:', err);
		res.status(500).json({ error: 'Failed to fetch Instagram video' });
	}
});

// Facebook download endpoint (placeholder logic)
app.get('/api/facebook', async (req, res) => {
	const { url } = req.query;
	console.log(`[FACEBOOK] Request received for URL: ${url}`);
	// Facebook video download is not officially supported; you may need to use a third-party API or service
	res.status(501).json({ error: 'Facebook download not implemented. Use a third-party API.' });
});

// Twitter download endpoint (placeholder logic)
app.get('/api/twitter', async (req, res) => {
	const { url } = req.query;
	console.log(`[TWITTER] Request received for URL: ${url}`);
	// Twitter video download is not officially supported; you may need to use a third-party API or service
	res.status(501).json({ error: 'Twitter download not implemented. Use a third-party API.' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
	console.log(`Downloader backend running on port ${PORT}`);
});
