import { Fragment } from "react";

import { TICKER_ITEMS } from "@/content/site";

export function Ticker() {
  return (
    <div
      aria-hidden="true"
      className="ticker overflow-hidden border-y border-white/10 bg-ink py-[17px] text-paper"
    >
      <div className="ticker-track">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex flex-none items-center gap-[26px] whitespace-nowrap pr-[26px] font-mono text-[0.62rem] font-medium uppercase leading-none tracking-[0.16em]"
          >
            {TICKER_ITEMS.map((item) => (
              <Fragment key={item}>
                <span>{item}</span>
                <span className="text-[0.72rem] text-lime">✦</span>
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
