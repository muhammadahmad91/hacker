type Props = {
  input: string;
  setInput: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
};

export default function CommandLine({
  input,
  setInput,
  onSubmit,
}: Props) {
  return (
    <form
      onSubmit={onSubmit}
      className="mt-4 flex items-center gap-2"
    >
      <span>{">"}</span>

      <input
        autoFocus
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full bg-transparent outline-none"
      />
    </form>
  );
}