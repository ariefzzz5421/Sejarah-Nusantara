"use client";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useCallback,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import type { HistoricalChapter } from "@/data/nusantara";

type Open = (
  cover: HTMLElement,
  chapter: HistoricalChapter,
  code: string,
) => void;
const Passage = createContext<Open>(() => {});
export const useBookPassage = () => useContext(Passage);

// The layout outlives both routes. Only the inert cover travels between them,
// so normal Link navigation, scroll restoration and focus remain with Next.
export default function BookPassage({ children }: { children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const destination = useRef("");
  const clear = useCallback(() => {
    host.current?.replaceChildren();
    destination.current = "";
  }, []);
  useEffect(() => {
    if (pathname !== destination.current) clear();
  }, [pathname, clear]);
  const open = useCallback<Open>(
    (cover, chapter, code) => {
      const root = host.current;
      if (
        !root ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      const rect = cover.getBoundingClientRect();
      const width = cover.offsetWidth,
        height = cover.offsetHeight;
      const scale = Math.min(
        (innerWidth * 0.438) / width,
        (innerHeight * 0.71) / height,
        1.55,
      );
      const book = document.createElement("div");
      book.className = "openingBook";
      book.style.width = width + "px";
      book.style.height = height + "px";
      book.style.left = innerWidth / 2 + "px";
      book.style.top = (innerHeight - height) / 2 + "px";
      book.style.setProperty(
        "--from-x",
        rect.left + rect.width / 2 - width / 2 - innerWidth / 2 + "px",
      );
      book.style.setProperty(
        "--from-y",
        rect.top + rect.height / 2 - innerHeight / 2 + "px",
      );
      book.style.setProperty("--book-scale", String(scale));
      book.style.setProperty(
        "--cloth",
        cover.style.getPropertyValue("--cloth"),
      );
      const title = document.createElement("div");
      title.className = "titleLeaf";
      for (const text of [code, chapter.title, chapter.period]) {
        const line = document.createElement(
          text === chapter.title ? "strong" : "span",
        );
        line.textContent = text;
        title.append(line);
      }
      const board = document.createElement("div");
      board.className = "openingBoard";
      const front = cover.cloneNode(true) as HTMLElement;
      front.removeAttribute("style");
      front.removeAttribute("data-slug");
      front.querySelector("a")?.remove();
      const lining = document.createElement("div");
      lining.className = "bookLining";
      board.append(front, lining);
      book.append(title, board);
      const scene = document.createElement("div");
      scene.className = "bindingScene";
      scene.append(book);
      scene.addEventListener("animationend", (event) => {
        if (
          event.animationName === "shelve" &&
          event.target === scene &&
          scene.parentNode === root
        )
          clear();
      });
      destination.current = "/bab/" + chapter.slug;
      root.replaceChildren(scene);
    },
    [clear],
  );
  return (
    <Passage.Provider value={open}>
      {children}
      <div ref={host} aria-hidden="true" inert />
    </Passage.Provider>
  );
}
