import { useState } from "react";

export default function HowDidYouHearForm() {
    const [selectedSource, setSelectedSource] = useState("");


    const options = [
        "Search Engine (Google, Yahoo, ...)",
        "Facebook/Instagram",
        "ChatGPT/AI/Grok",
        "Own Research",
        "Ball Machine Article",
        "YouTube",
        "Word of Mouth",
        "Email or Newsletter",
        "Other",
    ];

    return (

        <form className="space-y-4" >
          {options.map((option, idx) => (
            <label
              key={idx}
              className="flex items-center space-x-3 cursor-pointer"
            >
              <input
                type="radio"
                name="source"
                value={option}
                checked={selectedSource === option}
                onChange={(e) => setSelectedSource(e.target.value)}
                className="w-4 h-4 text-green-500 bg-gray-800 border-gray-600 focus:ring-green-500"
              />
              <span>{option}</span>
            </label>
          ))}

          <button
            type="submit"
            className="w-full text-sm sm:text-base rounded-full py-3 px-8 font-avenir uppercase text-t-green border-2 border-t-green bg-[rgba(192,242,12,0.10)] hover:bg-t-green hover:text-t-off-black transition duration-300"
          >
            Submit
          </button>
        </form>

    );
}
