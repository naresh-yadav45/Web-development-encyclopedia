import Playground from '../components/playground/Playground';

export default function PlaygroundPage() {
  return (
    <div className="mx-auto max-w-[1500px] px-4 py-10 sm:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Code Playground</h1>
      <p className="mb-6 mt-2 max-w-3xl text-navy-600 dark:text-slate-300">Write HTML, CSS and JavaScript and see the result in a sandboxed preview. This is a frontend playground; it does not run backend code.</p>
      <Playground />
    </div>
  );
}
