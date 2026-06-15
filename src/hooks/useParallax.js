import { useScroll, useTransform } from 'framer-motion';

export function useParallax() {
  const { scrollY } = useScroll();
  // As the user scrolls from 0px to 1000px down the page,
  // the image will slowly shift from 0% to -15% on the Y axis.
  const y = useTransform(scrollY, [0, 1000], ['0%', '-15%']);
  return y;
}