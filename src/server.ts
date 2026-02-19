import express from 'express';
import path from 'path';

const app = express();
const PORT = 3000;

// Serve static files from 'public' folder
app.use(express.static('/home/komet/source/komet-chess/public'));

app.listen(PORT, () => {
    console.log(`Komet Chess design server running at http://localhost:${PORT}`);
});
