const colors = ["blue-text-gradient", "green-text-gradient", "pink-text-gradient", "orange-text-gradient"];

const Tags = ({ items, className = "" }) => (
  <ul className={`flex flex-wrap gap-x-3 gap-y-1 ${className}`}>
    {items.map((tag, i) => (
      <li key={tag} className={`text-[14px] ${colors[i % colors.length]}`}>#{tag}</li>
    ))}
  </ul>
);

export default Tags;
