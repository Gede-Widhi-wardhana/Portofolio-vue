
export default async function handler(req, res) {
  // Hanya menerima POST
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method tidak diizinkan.',
    })
  }

  try {
    const { name, email, message, website } = req.body || {}

    // Honeypot untuk mengabaikan bot spam
    if (website) {
      return res.status(200).json({
        success: true,
        message: 'Pesan berhasil dikirim.',
      })
    }

    // Validasi input
    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof message !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Semua kolom wajib diisi.',
      })
    }

    if (
      name.length > 100 ||
      email.length > 254 ||
      message.length > 3000
    ) {
      return res.status(400).json({
        success: false,
        message: 'Pesan terlalu panjang.',
      })
    }

    // Ambil konfigurasi Telegram
    const botToken = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID

    console.log('Token tersedia:', Boolean(botToken))
    console.log('Chat ID tersedia:', Boolean(chatId))

    if (!botToken || !chatId) {
      throw new Error('Konfigurasi Telegram belum tersedia.')
    }

    // Susun pesan
    const telegramMessage = `
📩 PESAN BARU DARI PORTOFOLIO

👤 Nama:
${name.trim()}

📧 Email:
${email.trim()}

💬 Pesan:
${message.trim()}
    `.trim()

    // Kirim ke Telegram
    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: telegramMessage,
          disable_web_page_preview: true,
        }),
      }
    )

    const telegramResult = await telegramResponse.json()

    if (!telegramResponse.ok || !telegramResult.ok) {
      console.error('Telegram API error:', telegramResult)

      return res.status(502).json({
        success: false,
        message: 'Gagal mengirim pesan ke Telegram.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Pesan berhasil dikirim!',
    })

  } catch (error) {
    console.error('Contact API error:', error)

    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan pada server.',
    })
  }
}
