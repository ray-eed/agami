import React, { useEffect, useRef, useState } from "react";
import { SearchIcon } from "../icons/DomainIcons";

export interface SearchSuggestionItem {
  id: string;
  label: string;
  meta?: string;
  to?: string;
  query?: string;
}

interface SearchBarProps {
  initialValue?: string;
  placeholder: string;
  buttonLabel?: string;
  onSubmit: (query: string) => void;
  onChange?: (query: string) => void;
  suggestions?: SearchSuggestionItem[];
  onSelectSuggestion?: (item: SearchSuggestionItem) => void;
  ariaLabel?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  initialValue = "",
  placeholder,
  buttonLabel,
  onSubmit,
  onChange,
  suggestions = [],
  onSelectSuggestion,
  ariaLabel = "Search learning topics",
}) => {
  const [value, setValue] = useState(initialValue);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const filteredSuggestions = suggestions
    .filter((item) => {
      const q = value.trim().toLowerCase();
      if (!q) return true;
      return item.label.toLowerCase().includes(q) || (item.meta || "").toLowerCase().includes(q);
    })
    .slice(0, 6);

  const showDropdown = open && filteredSuggestions.length > 0 && Boolean(onSelectSuggestion);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpen(false);
    onSubmit(value.trim());
  };

  return (
    <div className="search-wrap" ref={wrapRef}>
      <form className="search-bar" onSubmit={handleSubmit} role="search">
        <span className="search-bar__icon">
          <SearchIcon size={18} />
        </span>
        <input
          type="search"
          className="search-bar__input"
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setValue(e.target.value);
            setOpen(true);
            onChange?.(e.target.value);
          }}
          placeholder={placeholder}
          aria-label={ariaLabel}
          aria-expanded={showDropdown}
          aria-autocomplete={suggestions.length > 0 ? "list" : undefined}
        />
        {buttonLabel && (
          <button type="submit" className="btn btn--primary btn--sm">
            {buttonLabel}
          </button>
        )}
      </form>

      {showDropdown && (
        <ul className="search-suggestions" role="listbox" aria-label={ariaLabel}>
          {filteredSuggestions.map((item) => (
            <li key={item.id} role="option" aria-selected={false}>
              <button
                type="button"
                className="search-suggestion-btn"
                onClick={() => {
                  setOpen(false);
                  onSelectSuggestion?.(item);
                }}
              >
                <span>{item.label}</span>
                {item.meta && <span className="search-suggestion-meta">{item.meta}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
