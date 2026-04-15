"use client";

import { useState } from "react";

type PingResponse = {
  ok: boolean;
  message: string;
  time: string;
};

export default function Home() {
  const [result, setResult] = useState<PingResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const callServer = async () => {
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/ping");
      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      const data: PingResponse = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-2xl p-8 font-sans">
      <h1 className="text-2xl font-bold">Пример: клиент вызывает сервер в Next.js</h1>
      <p className="mt-3 text-zinc-700">
        Это <b>клиентский компонент</b> (`use client`). По кнопке он делает запрос в
        серверный роут ` /api/ping ` и показывает ответ.
      </p>

      <button
        type="button"
        onClick={callServer}
        disabled={loading}
        className="mt-4 rounded bg-black px-4 py-2 text-white disabled:opacity-60"
      >
        {loading ? "Отправляем запрос..." : "Проверить сервер"}
      </button>

      {result && (
        <div className="mt-5 rounded border border-emerald-200 bg-emerald-50 p-4">
          <p className="font-medium text-emerald-800">Ответ получен:</p>
          <p className="mt-2">Статус: {result.ok ? "OK" : "Ошибка"}</p>
          <p>Сообщение сервера: {result.message}</p>
          <p>Время на сервере: {result.time}</p>
        </div>
      )}

      {error && (
        <p className="mt-4 rounded border border-red-200 bg-red-50 p-3 text-red-700">
          Ошибка запроса: {error}
        </p>
      )}
    </main>
  );
}
