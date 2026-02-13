import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from "@headlessui/react";
import { CheckIcon, ChevronDownIcon } from "@heroicons/react/20/solid";
import React from "react";

const options = ["Editing", "Suggesting", "Viewing"];

export function ToolbarListbox() {
  const [value, setValue] = React.useState(options[0]);

  return (
    <Listbox value={value} onChange={setValue}>
      <div>
        <ListboxButton className="flex cursor-pointer items-center gap-2 rounded bg-transparent px-2 py-1 text-sm text-gray-700 transition-colors hover:bg-gray-800">
          <span className="leading-5">{value}</span>
          <ChevronDownIcon className="ml-1 h-4 w-4 text-gray-700" aria-hidden="true" />
        </ListboxButton>

        <ListboxOptions
          anchor="bottom start"
          className="z-50 mt-1 min-w-48 origin-top rounded-lg border border-gray-300 bg-white py-2 shadow-lg transition duration-100 ease-out focus:outline-none [&:not([data-open])]:scale-95 [&:not([data-open])]:opacity-0"
        >
          {options.map((option) => (
            <ListboxOption
              key={option}
              value={option}
              className="relative flex cursor-pointer items-center px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
            >
              {({ selected }) => (
                <span className="flex w-full items-center gap-3">
                  <span className="flex h-4 w-4 items-center justify-center">
                    {selected && <CheckIcon className="h-4 w-4 text-blue-600" />}
                  </span>
                  <span className={selected ? "font-medium" : "font-normal"}>{option}</span>
                </span>
              )}
            </ListboxOption>
          ))}
        </ListboxOptions>
      </div>
    </Listbox>
  );
}

export default ToolbarListbox;
