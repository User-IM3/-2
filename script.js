async function sendMessage() {
  const input = document.getElementById("userInput");
  const chat = document.getElementById("chat");
  const userText = input.value.trim();
  if (!userText) return;

  chat.innerHTML += `<p><b>Ты:</b> ${userText}</p>`;
  input.value = "";

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: userText }] }]
      })
    });

    const data = await res.json();
    if (data.candidates && data.candidates.length > 0) {
      const reply = data.candidates[0].content.parts[0].text;
      chat.innerHTML += `<p><b>Матрикс:</b> ${reply}</p>`;
    } else {
      chat.innerHTML += `<p><b>Матрикс:</b> Ошибка: нет ответа от модели.</p>`;
    }
  } catch (err) {
    chat.innerHTML += `<p><b>Матрикс:</b> Ошибка соединения.</p>`;
  }

  chat.scrollTop = chat.scrollHeight;
}
