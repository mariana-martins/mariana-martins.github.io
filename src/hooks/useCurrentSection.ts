import { useEffect, useState } from 'react';

/** A heading counts as read from the middle of the screen up, however far up */
const READ_AREA = '100000px 0px -50% 0px';

/** The id of the last heading scrolled past; undefined above the first one */
export function useCurrentSection(headingIds: string[]): string | undefined {
  const [currentId, setCurrentId] = useState<string>();
  // Joined, so a new array with the same ids doesn't restart the observer
  const key = headingIds.join(' ');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }
    const ids = key.split(' ');
    const passed = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) {
            passed.add(target.id);
          } else {
            passed.delete(target.id);
          }
        }
        setCurrentId(ids.filter((id) => passed.has(id)).pop());
      },
      { rootMargin: READ_AREA },
    );
    for (const id of ids) {
      const heading = document.getElementById(id);
      if (heading) {
        observer.observe(heading);
      }
    }
    return () => observer.disconnect();
  }, [key]);

  return currentId;
}
