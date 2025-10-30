export default function Header() {
  return (
    <header className="mt-2 rounded-md px-10 py-6 shadow-xl">
      <h1 className="mb-1 bg-gradient-to-br from-emerald-600 to-sky-600 bg-clip-text text-5xl font-black text-transparent">
        React Calculator
      </h1>
      <p className="mx-auto max-w-sm text-sm text-slate-500">
        A simple calculator built using React, TypeScript and Tailwind CSS,
        developed by David Vornholt.
      </p>
    </header>
  );
}
