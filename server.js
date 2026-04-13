const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: '✅ سرور با موفقیت اجرا شد!' });
});

app.post('/api/send-ton', async (req, res) => {
    const { toAddress, amount, userId } = req.body;
    console.log(`📤 درخواست ارسال ${amount} TON به آدرس ${toAddress}`);
    res.json({ success: true, message: `${amount} TON با موفقیت ارسال شد` });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ سرور روی پورت ${PORT} اجرا شد`);
});
