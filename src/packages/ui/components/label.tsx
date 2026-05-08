type LabelProps = { text: string };

export function Label({ text }: LabelProps) {
  return <div className="text-lg font-medium">{text}</div>;
}
