"use client";

import { useEffect, useState } from "react";
import { Save, Plus, Trash2, Lock, CheckCircle2 } from "lucide-react";
import { CatalogConfig, MediaType } from "@/types/media";

export default function AdminCatalogPage() {
  const [config, setConfig] = useState<CatalogConfig | null>(null);
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<{ type: "ok" | "err"; msg: string } | null>(null);
  const [saving, setSaving] = useState(false);

  const [pinType, setPinType] = useState<MediaType>("movie");
  const [pinId, setPinId] = useState("");
  const [pinLabel, setPinLabel] = useState("Featured");
  const [blockInput, setBlockInput] = useState("");

  useEffect(() => {
    fetch("/api/catalog")
      .then((r) => r.json())
      .then((data) => setConfig(data));
  }, []);

  async function handleSave() {
    if (!config) return;
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch("/api/catalog", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": password,
        },
        body: JSON.stringify(config),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "err", msg: data.error || "Save failed" });
      } else {
        setStatus({ type: "ok", msg: "Catalog settings saved! Refresh homepage to view." });
      }
    } catch {
      setStatus({ type: "err", msg: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  }

  function addPinned() {
    if (!config) return;
    const id = Number(pinId);
    if (!id) return;
    setConfig({
      ...config,
      pinnedItems: [
        ...config.pinnedItems,
        { mediaType: pinType, tmdbId: id, label: pinLabel || "Featured" },
      ],
    });
    setPinId("");
  }

  function removePinned(index: number) {
    if (!config) return;
    setConfig({
      ...config,
      pinnedItems: config.pinnedItems.filter((_, i) => i !== index),
    });
  }

  function addBlockedId() {
    if (!config) return;
    const id = Number(blockInput);
    if (!id || config.blockedIds.includes(id)) return;
    setConfig({
      ...config,
      blockedIds: [...config.blockedIds, id],
    });
    setBlockInput("");
  }

  function removeBlockedId(id: number) {
    if (!config) return;
    setConfig({
      ...config,
      blockedIds: config.blockedIds.filter((x) => x !== id),
    });
  }

  if (!config) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-16 text-slate-400 text-sm">
        Loading catalog configuration...
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Manage Catalog</h1>
          <p className="text-xs text-slate-400 mt-1">
            Control hero banner, featured TMDB IDs, homepage categories, and hidden titles.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin password"
              className="pl-8 pr-3 py-2 rounded-lg bg-[#151D2E] border border-slate-700 text-sm text-white focus:outline-none focus:border-indigo-500"
            />
          </div>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 disabled:opacity-50 text-sm font-semibold text-white transition"
          >
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>

      {status && (
        <div
          className={`p-3.5 rounded-xl border text-sm flex items-center gap-2 ${
            status.type === "ok"
              ? "bg-emerald-950/50 border-emerald-500/40 text-emerald-300"
              : "bg-rose-950/50 border-rose-500/40 text-rose-300"
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{status.msg}</span>
        </div>
      )}

      <section className="rounded-2xl bg-[#111827] border border-slate-800 p-6 space-y-4">
        <h2 className="text-base font-bold text-white">1. Brand & Featured Hero</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-slate-400 mb-1">Platform Name</label>
            <input
              type="text"
              value={config.siteName}
              onChange={(e) => setConfig({ ...config, siteName: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#151D2E] border border-slate-700 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Hero Type</label>
            <select
              value={config.hero.mediaType}
              onChange={(e) =>
                setConfig({
                  ...config,
                  hero: { ...config.hero, mediaType: e.target.value as MediaType },
                })
              }
              className="w-full px-3 py-2 rounded-lg bg-[#151D2E] border border-slate-700 text-sm text-white"
            >
              <option value="movie">Movie</option>
              <option value="tv">TV Series</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Hero TMDB ID</label>
            <input
              type="number"
              value={config.hero.tmdbId}
              onChange={(e) =>
                setConfig({
                  ...config,
                  hero: { ...config.hero, tmdbId: Number(e.target.value) || 0 },
                })
              }
              className="w-full px-3 py-2 rounded-lg bg-[#151D2E] border border-slate-700 text-sm text-white"
            />
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-[#111827] border border-slate-800 p-6 space-y-4">
        <h2 className="text-base font-bold text-white">2. Featured / Pinned TMDB IDs</h2>
        <div className="flex flex-wrap gap-2">
          <select
            value={pinType}
            onChange={(e) => setPinType(e.target.value as MediaType)}
            className="px-3 py-2 rounded-lg bg-[#151D2E] border border-slate-700 text-sm text-white"
          >
            <option value="movie">Movie</option>
            <option value="tv">TV Series</option>
          </select>
          <input
            type="number"
            value={pinId}
            onChange={(e) => setPinId(e.target.value)}
            placeholder="TMDB ID (e.g. 315162)"
            className="px-3 py-2 rounded-lg bg-[#151D2E] border border-slate-700 text-sm text-white"
          />
          <input
            type="text"
            value={pinLabel}
            onChange={(e) => setPinLabel(e.target.value)}
            placeholder="Badge label"
            className="px-3 py-2 rounded-lg bg-[#151D2E] border border-slate-700 text-sm text-white"
          />
          <button
            type="button"
            onClick={addPinned}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium text-white"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {config.pinnedItems.map((item, idx) => (
            <span
              key={`${item.mediaType}-${item.tmdbId}-${idx}`}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#151D2E] border border-slate-700 text-xs"
            >
              <strong className="uppercase text-red-400">{item.mediaType}</strong> #{item.tmdbId} ({item.label})
              <button
                type="button"
                onClick={() => removePinned(idx)}
                className="text-slate-400 hover:text-rose-400"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-[#111827] border border-slate-800 p-6 space-y-4">
        <h2 className="text-base font-bold text-white">3. Homepage Category Rows</h2>
        <div className="space-y-2.5">
          {config.rows.map((row, idx) => (
            <div
              key={row.id}
              className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-[#151D2E] border border-slate-800"
            >
              <input
                type="text"
                value={row.title}
                onChange={(e) => {
                  const nextRows = [...config.rows];
                  nextRows[idx] = { ...row, title: e.target.value };
                  setConfig({ ...config, rows: nextRows });
                }}
                className="flex-1 min-w-[200px] px-3 py-1.5 rounded bg-[#0B0F19] border border-slate-700 text-sm text-white"
              />
              <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={row.enabled}
                  onChange={(e) => {
                    const nextRows = [...config.rows];
                    nextRows[idx] = { ...row, enabled: e.target.checked };
                    setConfig({ ...config, rows: nextRows });
                  }}
                  className="accent-red-600"
                />
                Visible
              </label>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-[#111827] border border-slate-800 p-6 space-y-4">
        <h2 className="text-base font-bold text-white">4. Hide Specific TMDB IDs</h2>
        <div className="flex gap-2">
          <input
            type="number"
            value={blockInput}
            onChange={(e) => setBlockInput(e.target.value)}
            placeholder="TMDB ID to hide"
            className="px-3 py-2 rounded-lg bg-[#151D2E] border border-slate-700 text-sm text-white"
          />
          <button
            type="button"
            onClick={addBlockedId}
            className="px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium text-white"
          >
            Hide ID
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {config.blockedIds.map((id) => (
            <span
              key={id}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#151D2E] border border-slate-700 text-xs"
            >
              #{id}
              <button
                type="button"
                onClick={() => removeBlockedId(id)}
                className="text-slate-400 hover:text-rose-400"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
