import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  Flame,
  BarChart3,
  Plus,
  Trash2,
  Pencil,
  Target,
  Moon,
  Sun,
  Filter,
  Trophy,
  Bell,
} from "lucide-react";

const initialHabits = [
  {
    id: 1,
    name: "Drink Water",
    category: "Health",
    color: "bg-sky-500",
    icon: "💧",
    targetType: "Yes/No",
    reminder: "08:00",
    logs: {
      "2026-03-01": true,
      "2026-03-02": true,
      "2026-03-03": false,
      "2026-03-04": true,
      "2026-03-05": true,
      "2026-03-06": true,
      "2026-03-07": true,
      "2026-03-08": false,
      "2026-03-09": true,
      "2026-03-10": true,
      "2026-03-11": true,
      "2026-03-12": false,
      "2026-03-13": true,
      "2026-03-14": true,
      "2026-03-15": true,
      "2026-03-16": true,
      "2026-03-17": true,
      "2026-03-18": false,
      "2026-03-19": true,
      "2026-03-20": true,
      "2026-03-21": true,
      "2026-03-22": true,
      "2026-03-23": true,
    },
  },
  {
    id: 2,
    name: "Read 20 Pages",
    category: "Study",
    color: "bg-violet-500",
    icon: "📚",
    targetType: "Yes/No",
    reminder: "21:00",
    logs: {
      "2026-03-01": true,
      "2026-03-02": false,
      "2026-03-03": true,
      "2026-03-04": false,
      "2026-03-05": true,
      "2026-03-06": false,
      "2026-03-07": true,
      "2026-03-08": true,
      "2026-03-09": false,
      "2026-03-10": true,
      "2026-03-11": true,
      "2026-03-12": false,
      "2026-03-13": false,
      "2026-03-14": true,
      "2026-03-15": true,
      "2026-03-16": true,
      "2026-03-17": false,
      "2026-03-18": true,
      "2026-03-19": false,
      "2026-03-20": true,
      "2026-03-21": true,
      "2026-03-22": false,
      "2026-03-23": true,
    },
  },
  {
    id: 3,
    name: "Workout",
    category: "Fitness",
    color: "bg-emerald-500",
    icon: "🏋️",
    targetType: "Yes/No",
    reminder: "18:00",
    logs: {
      "2026-03-01": false,
      "2026-03-02": true,
      "2026-03-03": false,
      "2026-03-04": true,
      "2026-03-05": false,
      "2026-03-06": true,
      "2026-03-07": false,
      "2026-03-08": true,
      "2026-03-09": false,
      "2026-03-10": true,
      "2026-03-11": false,
      "2026-03-12": true,
      "2026-03-13": false,
      "2026-03-14": true,
      "2026-03-15": false,
      "2026-03-16": true,
      "2026-03-17": false,
      "2026-03-18": true,
      "2026-03-19": false,
      "2026-03-20": true,
      "2026-03-21": false,
      "2026-03-22": true,
      "2026-03-23": true,
    },
  },
  {
    id: 4,
    name: "Sleep Before 11",
    category: "Routine",
    color: "bg-amber-500",
    icon: "😴",
    targetType: "Yes/No",
    reminder: "22:30",
    logs: {
      "2026-03-01": true,
      "2026-03-02": true,
      "2026-03-03": true,
      "2026-03-04": false,
      "2026-03-05": false,
      "2026-03-06": true,
      "2026-03-07": true,
      "2026-03-08": true,
      "2026-03-09": true,
      "2026-03-10": false,
      "2026-03-11": true,
      "2026-03-12": true,
      "2026-03-13": false,
      "2026-03-14": true,
      "2026-03-15": true,
      "2026-03-16": false,
      "2026-03-17": true,
      "2026-03-18": true,
      "2026-03-19": true,
      "2026-03-20": false,
      "2026-03-21": true,
      "2026-03-22": true,
      "2026-03-23": false,
    },
  },
];

const categoryOptions = ["All", "Health", "Study", "Fitness", "Routine", "Mindset"];
const colorOptions = [
  "bg-sky-500",
  "bg-violet-500",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-rose-500",
  "bg-cyan-500",
];

function formatDateKey(date) {
  return date.toISOString().split("T")[0];
}

function getDaysInMonth(year, monthIndex) {
  const count = new Date(year, monthIndex + 1, 0).getDate();
  return Array.from({ length: count }, (_, i) => new Date(year, monthIndex, i + 1));
}

function calculateStreak(logs) {
  const keys = Object.keys(logs).sort();
  let best = 0;
  let current = 0;
  for (const k of keys) {
    if (logs[k]) {
      current += 1;
      best = Math.max(best, current);
    } else {
      current = 0;
    }
  }
  return { current, best };
}

function cls(...names) {
  return names.filter(Boolean).join(" ");
}

function ProgressRing({ value, label, icon: Icon }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const dash = circumference - (value / 100) * circumference;

  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{label}</p>
        <Icon className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
      </div>
      <div className="flex items-center gap-4">
        <svg width="84" height="84" viewBox="0 0 84 84" className="shrink-0">
          <circle cx="42" cy="42" r={radius} fill="none" stroke="currentColor" strokeWidth="8" className="text-zinc-200 dark:text-zinc-800" />
          <circle
            cx="42"
            cy="42"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dash}
            className="text-zinc-900 dark:text-white"
            transform="rotate(-90 42 42)"
          />
        </svg>
        <div>
          <p className="text-2xl font-bold text-zinc-900 dark:text-white">{value}%</p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Completed this month</p>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, subtext, icon: Icon }) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{title}</p>
        <Icon className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
      </div>
      <p className="text-2xl font-bold text-zinc-900 dark:text-white">{value}</p>
      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{subtext}</p>
    </div>
  );
}

function SmallBarChart({ data }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Weekly progress</p>
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">Month overview</h3>
        </div>
        <BarChart3 className="h-5 w-5 text-zinc-500 dark:text-zinc-400" />
      </div>
      <div className="flex h-44 items-end gap-3">
        {data.map((item) => (
          <div key={item.label} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex h-36 w-full items-end rounded-2xl bg-zinc-100 p-1 dark:bg-zinc-800">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(item.value / max) * 100}%` }}
                transition={{ duration: 0.5 }}
                className="w-full rounded-xl bg-zinc-900 dark:bg-white"
              />
            </div>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HabitCard({ habit, todayKey, onToggleToday }) {
  const done = !!habit.logs[todayKey];
  const { current, best } = calculateStreak(habit.logs);
  const totalLogged = Object.keys(habit.logs).length;
  const completed = Object.values(habit.logs).filter(Boolean).length;
  const rate = totalLogged ? Math.round((completed / totalLogged) * 100) : 0;

  return (
    <motion.div layout className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className={cls("flex h-12 w-12 items-center justify-center rounded-2xl text-xl text-white", habit.color)}>
            <span>{habit.icon}</span>
          </div>
          <div>
            <h3 className="font-semibold text-zinc-900 dark:text-white">{habit.name}</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{habit.category} • Reminder {habit.reminder}</p>
          </div>
        </div>
        <button
          onClick={() => onToggleToday(habit.id)}
          className={cls(
            "rounded-2xl px-4 py-2 text-sm font-medium transition",
            done
              ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
              : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
          )}
        >
          {done ? "Done" : "Mark done"}
        </button>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-2xl bg-zinc-50 p-3 dark:bg-zinc-800/70">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Success</p>
          <p className="mt-1 text-lg font-bold text-zinc-900 dark:text-white">{rate}%</p>
        </div>
        <div className="rounded-2xl bg-zinc-50 p-3 dark:bg-zinc-800/70">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Current streak</p>
          <p className="mt-1 text-lg font-bold text-zinc-900 dark:text-white">{current}</p>
        </div>
        <div className="rounded-2xl bg-zinc-50 p-3 dark:bg-zinc-800/70">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Best streak</p>
          <p className="mt-1 text-lg font-bold text-zinc-900 dark:text-white">{best}</p>
        </div>
      </div>
    </motion.div>
  );
}

function HabitForm({ onSubmit, editHabit, onCancel }) {
  const [name, setName] = useState(editHabit?.name || "");
  const [category, setCategory] = useState(editHabit?.category || "Health");
  const [icon, setIcon] = useState(editHabit?.icon || "✨");
  const [reminder, setReminder] = useState(editHabit?.reminder || "08:00");
  const [color, setColor] = useState(editHabit?.color || colorOptions[0]);

  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Habit management</p>
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{editHabit ? "Edit habit" : "Add new habit"}</h3>
        </div>
        {editHabit && (
          <button onClick={onCancel} className="rounded-2xl bg-zinc-100 px-3 py-2 text-sm dark:bg-zinc-800 dark:text-zinc-200">
            Cancel
          </button>
        )}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Habit name"
          className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none ring-0 placeholder:text-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
        >
          {categoryOptions.filter((c) => c !== "All").map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input
          value={icon}
          onChange={(e) => setIcon(e.target.value)}
          placeholder="Emoji icon"
          className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none placeholder:text-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
        />
        <input
          value={reminder}
          onChange={(e) => setReminder(e.target.value)}
          type="time"
          className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
        />
      </div>

      <div className="mt-4">
        <p className="mb-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">Color</p>
        <div className="flex flex-wrap gap-2">
          {colorOptions.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className={cls(
                "h-10 w-10 rounded-2xl border-2 transition",
                c,
                color === c ? "border-zinc-900 dark:border-white" : "border-transparent"
              )}
            />
          ))}
        </div>
      </div>

      <button
        onClick={() => {
          if (!name.trim()) return;
          onSubmit({ name: name.trim(), category, icon, reminder, color });
          setName("");
          setCategory("Health");
          setIcon("✨");
          setReminder("08:00");
          setColor(colorOptions[0]);
        }}
        className="mt-5 flex items-center gap-2 rounded-2xl bg-zinc-900 px-4 py-3 text-sm font-medium text-white dark:bg-white dark:text-zinc-900"
      >
        <Plus className="h-4 w-4" />
        {editHabit ? "Save changes" : "Add habit"}
      </button>
    </div>
  );
}

function MonthGrid({ habits, days, onToggleDay }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="overflow-x-auto">
        <div className="min-w-[960px]">
          <div className="grid grid-cols-[240px_repeat(31,minmax(36px,1fr))_90px] border-b border-zinc-200 dark:border-zinc-800">
            <div className="sticky left-0 z-10 bg-white p-4 font-semibold text-zinc-900 dark:bg-zinc-900 dark:text-white">Habit</div>
            {Array.from({ length: 31 }, (_, i) => (
              <div key={i} className="p-3 text-center text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {i + 1}
              </div>
            ))}
            <div className="p-4 text-center text-sm font-semibold text-zinc-900 dark:text-white">Rate</div>
          </div>

          {habits.map((habit) => {
            const activeDays = days.length;
            const completed = days.filter((d) => habit.logs[formatDateKey(d)]).length;
            const rate = activeDays ? Math.round((completed / activeDays) * 100) : 0;
            return (
              <div
                key={habit.id}
                className="grid grid-cols-[240px_repeat(31,minmax(36px,1fr))_90px] border-b border-zinc-100 dark:border-zinc-800/70"
              >
                <div className="sticky left-0 z-10 flex items-center gap-3 bg-white p-4 dark:bg-zinc-900">
                  <div className={cls("flex h-10 w-10 items-center justify-center rounded-2xl text-white", habit.color)}>{habit.icon}</div>
                  <div>
                    <p className="font-medium text-zinc-900 dark:text-white">{habit.name}</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">{habit.category}</p>
                  </div>
                </div>
                {Array.from({ length: 31 }, (_, i) => {
                  const day = i < days.length ? days[i] : null;
                  const key = day ? formatDateKey(day) : null;
                  const done = key ? !!habit.logs[key] : false;
                  return (
                    <button
                      key={i}
                      disabled={!day}
                      onClick={() => key && onToggleDay(habit.id, key)}
                      className={cls(
                        "m-1 h-9 rounded-xl border text-xs transition",
                        !day && "cursor-not-allowed border-transparent bg-transparent",
                        day && done && "border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-900",
                        day && !done && "border-zinc-200 bg-zinc-50 text-zinc-500 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
                      )}
                    >
                      {day ? "✓" : ""}
                    </button>
                  );
                })}
                <div className="flex items-center justify-center p-4 text-sm font-semibold text-zinc-900 dark:text-white">{rate}%</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function HabitTrackerWebsite() {
  const today = new Date("2026-03-23T12:00:00");
  const todayKey = formatDateKey(today);
  const [dark, setDark] = useState(false);
  const [page, setPage] = useState("Dashboard");
  const [category, setCategory] = useState("All");
  const [habits, setHabits] = useState(initialHabits);
  const [editHabit, setEditHabit] = useState(null);
  const [selectedDate] = useState(today);

  const year = selectedDate.getFullYear();
  const monthIndex = selectedDate.getMonth();
  const monthName = selectedDate.toLocaleString("en-US", { month: "long" });
  const days = useMemo(() => getDaysInMonth(year, monthIndex), [year, monthIndex]);

  const filteredHabits = useMemo(() => {
    if (category === "All") return habits;
    return habits.filter((h) => h.category === category);
  }, [habits, category]);

  const totals = useMemo(() => {
    const activeDays = days.length * habits.length;
    const completed = habits.reduce((sum, habit) => sum + days.filter((d) => habit.logs[formatDateKey(d)]).length, 0);
    const monthlyRate = activeDays ? Math.round((completed / activeDays) * 100) : 0;

    const todayCompleted = habits.filter((h) => h.logs[todayKey]).length;
    const todayRate = habits.length ? Math.round((todayCompleted / habits.length) * 100) : 0;

    const streaks = habits.map((h) => calculateStreak(h.logs));
    const longest = Math.max(...streaks.map((s) => s.best), 0);
    const currentBest = Math.max(...streaks.map((s) => s.current), 0);

    return { monthlyRate, todayRate, longest, currentBest, todayCompleted };
  }, [habits, days, todayKey]);

  const weeklyData = useMemo(() => {
    const buckets = [0, 0, 0, 0, 0];
    habits.forEach((habit) => {
      days.forEach((day, idx) => {
        if (habit.logs[formatDateKey(day)]) {
          buckets[Math.floor(idx / 7)] += 1;
        }
      });
    });
    return buckets.map((value, i) => ({ label: `W${i + 1}`, value }));
  }, [habits, days]);

  const insight = useMemo(() => {
    const ranked = habits
      .map((h) => {
        const completed = days.filter((d) => h.logs[formatDateKey(d)]).length;
        return { name: h.name, completed };
      })
      .sort((a, b) => b.completed - a.completed);
    return {
      best: ranked[0]?.name || "—",
      needsWork: ranked[ranked.length - 1]?.name || "—",
    };
  }, [habits, days]);

  function toggleToday(habitId) {
    setHabits((prev) =>
      prev.map((h) => (h.id === habitId ? { ...h, logs: { ...h.logs, [todayKey]: !h.logs[todayKey] } } : h))
    );
  }

  function toggleDay(habitId, key) {
    setHabits((prev) =>
      prev.map((h) => (h.id === habitId ? { ...h, logs: { ...h.logs, [key]: !h.logs[key] } } : h))
    );
  }

  function addHabit(data) {
    if (editHabit) {
      setHabits((prev) => prev.map((h) => (h.id === editHabit.id ? { ...h, ...data } : h)));
      setEditHabit(null);
      return;
    }

    const newHabit = {
      id: Date.now(),
      ...data,
      targetType: "Yes/No",
      logs: {},
    };
    setHabits((prev) => [newHabit, ...prev]);
  }

  function deleteHabit(id) {
    setHabits((prev) => prev.filter((h) => h.id !== id));
    if (editHabit?.id === id) setEditHabit(null);
  }

  const pages = ["Dashboard", "Track", "Habits", "Insights"];

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
            <aside className="rounded-[28px] border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">Habit tracker</p>
                  <h1 className="text-2xl font-bold">Momentum</h1>
                </div>
                <button
                  onClick={() => setDark((v) => !v)}
                  className="rounded-2xl bg-zinc-100 p-3 dark:bg-zinc-800"
                >
                  {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </button>
              </div>

              <div className="space-y-2">
                {pages.map((item) => {
                  const Icon =
                    item === "Dashboard"
                      ? Target
                      : item === "Track"
                      ? Calendar
                      : item === "Habits"
                      ? CheckCircle2
                      : BarChart3;
                  return (
                    <button
                      key={item}
                      onClick={() => setPage(item)}
                      className={cls(
                        "flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition",
                        page === item
                          ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                          : "bg-transparent text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {item}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 rounded-3xl bg-zinc-50 p-4 dark:bg-zinc-800/70">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4" />
                  <p className="text-sm font-medium">Today reminder</p>
                </div>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                  Tap your habits before bed to keep your streak alive.
                </p>
              </div>
            </aside>

            <main className="space-y-6">
              <div className="flex flex-col gap-4 rounded-[28px] border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">{monthName} {year}</p>
                  <h2 className="text-2xl font-bold">Build consistency, one day at a time</h2>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2 rounded-2xl bg-zinc-100 px-3 py-2 dark:bg-zinc-800">
                    <Filter className="h-4 w-4 text-zinc-500" />
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="bg-transparent text-sm outline-none"
                    >
                      {categoryOptions.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="rounded-2xl bg-zinc-100 px-4 py-2 text-sm dark:bg-zinc-800">Today: {todayKey}</div>
                </div>
              </div>

              {page === "Dashboard" && (
                <div className="space-y-6">
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard title="Habits" value={habits.length} subtext="Active routines" icon={CheckCircle2} />
                    <StatCard title="Today" value={`${totals.todayRate}%`} subtext={`${totals.todayCompleted}/${habits.length} completed`} icon={Calendar} />
                    <StatCard title="Current streak" value={totals.currentBest} subtext="Best current run" icon={Flame} />
                    <StatCard title="Longest streak" value={totals.longest} subtext="Your personal best" icon={Trophy} />
                  </div>

                  <div className="grid gap-4 xl:grid-cols-[1.1fr_1fr]">
                    <ProgressRing value={totals.monthlyRate} label="Monthly completion" icon={Target} />
                    <SmallBarChart data={weeklyData} />
                  </div>

                  <div className="grid gap-4 xl:grid-cols-2">
                    <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">Today’s habits</p>
                      <div className="mt-4 grid gap-4">
                        {filteredHabits.map((habit) => (
                          <HabitCard key={habit.id} habit={habit} todayKey={todayKey} onToggleToday={toggleToday} />
                        ))}
                      </div>
                    </div>

                    <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">Quick insights</p>
                      <div className="mt-4 space-y-4">
                        <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-800/70">
                          <p className="text-sm text-zinc-500 dark:text-zinc-400">Best performing habit</p>
                          <p className="mt-1 text-xl font-bold">{insight.best}</p>
                        </div>
                        <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-800/70">
                          <p className="text-sm text-zinc-500 dark:text-zinc-400">Needs more consistency</p>
                          <p className="mt-1 text-xl font-bold">{insight.needsWork}</p>
                        </div>
                        <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-800/70">
                          <p className="text-sm text-zinc-500 dark:text-zinc-400">Why this is better than a sheet</p>
                          <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                            Faster check-ins, cleaner mobile view, automatic progress, streak tracking, and habit insights without scrolling through a giant table.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {page === "Track" && <MonthGrid habits={filteredHabits} days={days} onToggleDay={toggleDay} />}

              {page === "Habits" && (
                <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
                  <HabitForm onSubmit={addHabit} editHabit={editHabit} onCancel={() => setEditHabit(null)} />

                  <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Your habits</p>
                    <div className="mt-4 grid gap-3">
                      {habits.map((habit) => (
                        <div
                          key={habit.id}
                          className="flex flex-col gap-3 rounded-3xl border border-zinc-200 p-4 dark:border-zinc-800 md:flex-row md:items-center md:justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <div className={cls("flex h-12 w-12 items-center justify-center rounded-2xl text-white", habit.color)}>{habit.icon}</div>
                            <div>
                              <p className="font-semibold text-zinc-900 dark:text-white">{habit.name}</p>
                              <p className="text-sm text-zinc-500 dark:text-zinc-400">{habit.category} • {habit.reminder}</p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                setEditHabit(habit);
                                setPage("Habits");
                              }}
                              className="rounded-2xl bg-zinc-100 p-3 dark:bg-zinc-800"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => deleteHabit(habit.id)}
                              className="rounded-2xl bg-zinc-100 p-3 dark:bg-zinc-800"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {page === "Insights" && (
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {habits.map((habit) => {
                    const doneCount = days.filter((d) => habit.logs[formatDateKey(d)]).length;
                    const percent = days.length ? Math.round((doneCount / days.length) * 100) : 0;
                    const streak = calculateStreak(habit.logs);
                    return (
                      <div key={habit.id} className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                        <div className="flex items-center gap-3">
                          <div className={cls("flex h-12 w-12 items-center justify-center rounded-2xl text-white", habit.color)}>{habit.icon}</div>
                          <div>
                            <h3 className="font-semibold text-zinc-900 dark:text-white">{habit.name}</h3>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400">{habit.category}</p>
                          </div>
                        </div>
                        <div className="mt-4 grid grid-cols-3 gap-3">
                          <div className="rounded-2xl bg-zinc-50 p-3 text-center dark:bg-zinc-800/70">
                            <p className="text-xs text-zinc-500 dark:text-zinc-400">Month</p>
                            <p className="mt-1 text-lg font-bold">{percent}%</p>
                          </div>
                          <div className="rounded-2xl bg-zinc-50 p-3 text-center dark:bg-zinc-800/70">
                            <p className="text-xs text-zinc-500 dark:text-zinc-400">Current</p>
                            <p className="mt-1 text-lg font-bold">{streak.current}</p>
                          </div>
                          <div className="rounded-2xl bg-zinc-50 p-3 text-center dark:bg-zinc-800/70">
                            <p className="text-xs text-zinc-500 dark:text-zinc-400">Best</p>
                            <p className="mt-1 text-lg font-bold">{streak.best}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
