"use client";

import { useState, useEffect } from "react";
import { Trash2 } from "lucide-react";

type Log = {
  date: string;
  text: string;
};

export default function Home() {
  const [condition, setCondition] = useState("");
  const [logs, setLogs] = useState<Log[]>([]);

  useEffect(() => {
    const savedLogs = localStorage.getItem("healthLogs");
    if (savedLogs) {
      setLogs(JSON.parse(savedLogs));
    }
  }, []);

  function saveLog() {
    if (condition === "") return;

    const now = new Date();

    const date = now.toLocaleDateString("ja-JP", {
      month: "2-digit",
      day: "2-digit",
    });

    const time = now.toLocaleTimeString("ja-JP", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const datetime = `${date} ${time}`;

    const newLogs: Log[] = [{ date: datetime, text: condition }, ...logs];

    setLogs(newLogs);
    localStorage.setItem("healthLogs", JSON.stringify(newLogs));

    setCondition("");
  }

  function deleteLog(index: number) {
    const newLogs = logs.filter((_, i) => i !== index);
    setLogs(newLogs);
    localStorage.setItem("healthLogs", JSON.stringify(newLogs));
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-100 to-indigo-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white/80 backdrop-blur rounded-3xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          健康観察アプリ
        </h1>
        <p className="text-gray-500 mb-6">
          あなたの体調を記録しよう
        </p>

        <div className="flex gap-3 mb-8">
          <input
            type="text"
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveLog();
            }}
            placeholder="現在の体調は？"
            className="flex-1 rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
          <button
            onClick={saveLog}
            className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:opacity-90 text-white font-medium px-6 py-3 rounded-xl shadow-md transition active:scale-95"
          >
            保存
          </button>
        </div>

        <h2 className="text-lg font-semibold mb-4 text-gray-700">
          記録履歴
        </h2>

        <div className="space-y-3">
          {logs.length === 0 && (
            <div className="text-center text-gray-400 py-8">
              まだ記録がありません
            </div>
          )}

          {logs.map((log, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition"
            >
              <div>
                <p className="text-xs text-gray-400">{log.date}</p>
                <p className="text-gray-800 font-medium">{log.text}</p>
              </div>
              <button
                onClick={() => deleteLog(index)}
                className="text-red-500 hover:text-red-700 transition"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

