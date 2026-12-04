import React, { useState } from "react";
import { SearchIcon } from "../icons/DomainIcons";

interface SearchBarProps {
  initialValue?: string;
  placeholder: string;
  buttonLabel?: string;
  onSubmit: (query: string) => void;
  onChange?: (query: string) => void;
  ariaLabel?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  initialValue = "",
  placeholder,
  buttonLabel,
  onSubmit,
  onChange,
  ariaLabel = "Search learning topics",
}) => {
  const [value, setValue] = useState(initialValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(value.trim());
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit} role="search">
      <span className="search-bar__icon">
        <SearchIcon size={18} />
      </span>
      <input
        type="search"
        className="search-bar__input"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          onChange?.(e.target.value);
        }}
        placeholder={placeholder}
        aria-label={ariaLabel}
      />
      {buttonLabel && (
        <button type="submit" className="btn btn--primary btn--sm">
          {buttonLabel}
        </button>
      )}
    </form>
  );
};
