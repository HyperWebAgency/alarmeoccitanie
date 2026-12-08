"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

type Option = { value: string; label: string };

type Props = {
  id: string;
  name: string;
  labelId: string;
  options: Option[];
  placeholder: string;
  /** Field look of the closed box, shared with the form's inputs. */
  triggerClassName: string;
};

// Accent-insensitive first letter, so typing "e" also reaches "Étude".
const initial = (s: string) => s.normalize("NFD").charAt(0).toLowerCase();

// Site-styled dropdown replacing the native <select>, whose option list is drawn by the OS and can't be
// styled. Follows the WAI-ARIA "select-only combobox" pattern: focus stays on the box, the highlighted
// option is announced through aria-activedescendant. The value is posted via a hidden input.
export function Select({ id, name, labelId, options, placeholder, triggerClassName }: Props) {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [dropUp, setDropUp] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const listId = `${id}-listbox`;
  const optionId = (i: number) => `${id}-option-${i}`;
  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = options[selectedIndex];

  // Close on a tap/click anywhere else (touch browsers don't always focus the box, so blur alone isn't enough).
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!triggerRef.current?.parentElement?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Keep the highlighted option visible when moving through a scrolled list.
  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const openList = (index = Math.max(selectedIndex, 0)) => {
    // Open upwards when the list wouldn't fit below the box but would above it.
    const rect = triggerRef.current?.getBoundingClientRect();
    const listHeight = listRef.current?.offsetHeight ?? 0;
    if (rect) {
      const below = window.innerHeight - rect.bottom;
      setDropUp(below < listHeight + 16 && rect.top > below);
    }
    setActive(index);
    setOpen(true);
  };

  const choose = (index: number) => {
    setValue(options[index].value);
    setOpen(false);
  };

  // Jump to the next option starting with the typed letter, wrapping around.
  const typeAhead = (key: string) => {
    const from = open ? active : Math.max(selectedIndex, -1);
    for (let step = 1; step <= options.length; step++) {
      const i = (from + step) % options.length;
      if (initial(options[i].label) === initial(key)) return i;
    }
    return -1;
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = options.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) openList();
        else setActive(Math.min(active + 1, last));
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!open) openList();
        else setActive(Math.max(active - 1, 0));
        break;
      case "Home":
      case "End":
        e.preventDefault();
        if (open) setActive(e.key === "Home" ? 0 : last);
        else openList(e.key === "Home" ? 0 : last);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (open) choose(active);
        else openList();
        break;
      case "Escape":
        if (open) {
          e.preventDefault();
          setOpen(false);
        }
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          const i = typeAhead(e.key);
          if (i < 0) return;
          if (open) setActive(i);
          else openList(i);
        }
    }
  };

  return (
    <div className="relative">
      <input type="hidden" name={name} value={value} />

      <div
        ref={triggerRef}
        id={id}
        role="combobox"
        tabIndex={0}
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-controls={listId}
        aria-expanded={open}
        aria-activedescendant={open ? optionId(active) : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
        className={`${triggerClassName} flex cursor-pointer items-center justify-between gap-3 select-none ${
          open ? "border-gold shadow-[0_0_0.625rem_rgba(200,153,47,0.1)]" : ""
        }`}
      >
        <span className={`truncate ${selected ? "" : "text-[#999]"}`}>{selected ? selected.label : placeholder}</span>
        <svg
          width="1rem"
          height="1rem"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`shrink-0 text-[#555] transition-transform duration-200 ease-out motion-reduce:transition-none ${
            open ? "rotate-180" : ""
          }`}
        >
          <polyline points="6,9 12,15 18,9" />
        </svg>
      </div>

      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        aria-labelledby={labelId}
        // Keep focus on the box while clicking an option or the list's scrollbar.
        onMouseDown={(e) => e.preventDefault()}
        className={`absolute right-0 z-20 max-h-[20rem] w-max max-w-[calc(100vw-3rem)] min-w-full overflow-y-auto overscroll-contain rounded-[0.875rem] border border-[#e8e8e8] bg-white p-1.5 shadow-[0_1.25rem_3.125rem_rgba(14,34,56,0.14)] transition-[opacity,transform,visibility] duration-150 ease-out motion-reduce:transition-none ${
          dropUp ? "bottom-full mb-2 origin-bottom" : "top-full mt-2 origin-top"
        } ${open ? "visible scale-100 opacity-100" : "pointer-events-none invisible scale-[0.97] opacity-0"}`}
      >
        {options.map((o, i) => {
          const isSelected = i === selectedIndex;
          return (
            <li
              key={o.value}
              id={optionId(i)}
              role="option"
              aria-selected={isSelected}
              onClick={() => choose(i)}
              onMouseMove={() => active !== i && setActive(i)}
              className={`flex cursor-pointer items-center justify-between gap-4 rounded-[0.5625rem] px-3.5 py-[0.7rem] text-[0.95rem] whitespace-nowrap transition-colors duration-100 ${
                open && i === active ? "bg-gold/10" : ""
              } ${isSelected ? "font-semibold text-navy" : "text-[#1a1a1a]"}`}
            >
              {o.label}
              <svg
                width="1rem"
                height="1rem"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`shrink-0 text-gold-dark ${isSelected ? "" : "invisible"}`}
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
