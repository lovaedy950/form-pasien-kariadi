import { google } from 'googleapis';

// Inisialisasi Google Auth
const auth = new google.auth.GoogleAuth({
    credentials: JSON.parse(process.env.GOOGLE_CREDENTIALS),
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

const sheets = google.sheets({ version: 'v4', auth });
const SPREADSHEET_ID = '1n4NW8MI98xwZIPUJUo4y6QT21n2e4XV2vbL2jMBkwFM';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { tanggal, nama, rm, keterangan } = req.body;

    if (!tanggal || !nama || !rm) {
        return res.status(400).json({ error: 'Data tidak lengkap' });
    }

    try {
        await sheets.spreadsheets.values.append({
            spreadsheetId: SPREADSHEET_ID,
            range: 'Sheet1!A:D',
            valueInputOption: 'USER_ENTERED',
            resource: {
                values: [[tanggal, nama, rm, keterangan || '']],
            },
        });
        return res.status(200).json({ message: 'Success' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Gagal menyimpan ke spreadsheet' });
    }
}
