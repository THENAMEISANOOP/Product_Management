export default function DarkModeToggle({ dark, setDark }) {
  return (
    <button
      onClick={() => setDark(!dark)}
      className="px-4 py-2 rounded bg-gray-800 text-white dark:bg-yellow-400 dark:text-black transition"
    >
      {dark ? "☀ Light" : "🌙 Dark"}
    </button>
  );
}
