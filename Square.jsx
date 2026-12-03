export default function Square({ value, onClick }) {
  return <button className="square" onClick={onClick} aria-label={value ? `Casa ${value}` : 'Casa vazia'}>{value}</button>;
}
