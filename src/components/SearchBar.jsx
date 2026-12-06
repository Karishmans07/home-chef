import { useId } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search dishes, regional cuisines, or home chefs...',
  label = 'Search homemade food',
}) {
  const inputId = useId();

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(value);
  };

  return (
    <search className="search-wrapper">
      <form className="search-form" onSubmit={handleSubmit} role="search">
        <label htmlFor={inputId} className="visually-hidden">
          {label}
        </label>
        <Search size={18} className="search-icon" aria-hidden="true" />
        <input
          id={inputId}
          type="search"
          className="search-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="search"
        />
        {value && (
          <button
            type="button"
            className="search-clear"
            aria-label="Clear search query"
            onClick={() => onChange('')}
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}
        <button type="submit" className="btn btn-primary btn-sm search-submit">
          Search
        </button>
      </form>
    </search>
  );
}
