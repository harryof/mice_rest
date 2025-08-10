const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

interface OrderNotificationPayload {
  orderId: string;
  userName: string;
  userEmail: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  address: string;
  phone: string;
  notes?: string;
}

async function sendTelegramMessage(botToken: string, chatId: string, message: string) {
  const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
      parse_mode: 'Markdown',
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Telegram API error: ${response.status} - ${errorText}`);
  }

  return response.json();
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const payload: OrderNotificationPayload = await req.json();

    const botToken = Deno.env.get('TELEGRAM_BOT_TOKEN');
    const chatId1 = Deno.env.get('MY_TELEGRAM_ID');
    const chatId2 = Deno.env.get('GF_TELEGRAM_ID');

    if (!botToken || !chatId1 || !chatId2) {
      console.log('Telegram credentials not configured properly');
      return new Response(
        JSON.stringify({
          success: true,
          message: 'Telegram notification skipped (credentials missing)',
        }),
        { headers: { 'Content-Type': 'application/json', ...corsHeaders } }
      );
    }

    const itemsList = payload.items
      .map(item => `• ${item.name} × ${item.quantity} = ${item.price * item.quantity} 💋`)
      .join('\n');

    const orderDate = new Date().toLocaleString('ru-RU', {
      timeZone: 'Europe/Moscow',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });

    const message = `
🍱 *Новый заказ MЫФ REST!*

📋 *Заказ №* \`${payload.orderId.slice(-8)}\`
👤 *Клиент:* ${payload.userName}
📧 *Email:* ${payload.userEmail}

🛍️ *Состав заказа:*
${itemsList}

💰 *Итого:* *${payload.total} 💋*

📍 *Адрес доставки:*
${payload.address}

📞 *Телефон:* ${payload.phone}

${payload.notes ? `📝 *Комментарий:*\n${payload.notes}\n` : ''}
⏰ *Дата и время заказа:* ${orderDate}

---
🚀 *MЫФ REST* - на страже вашего настроения
    `.trim();

    // Отправляем сообщение в оба чата
    await Promise.all([
      sendTelegramMessage(botToken, chatId1, message),
      sendTelegramMessage(botToken, chatId2, message),
    ]);

    return new Response(
      JSON.stringify({ success: true, message: 'Telegram messages sent to both chats' }),
      {
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      }
    );
  } catch (error) {
    console.error('Error processing order notification:', error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      }
    );
  }
});