import { A, H1 } from "./components/prose";

export default function NotFound() {
  return (
    <article>
      <H1>Page not found</H1>
      <p className="mt-[1em]">
        Nothing lives at this address. <A href="/">Go home</A>.
      </p>
    </article>
  );
}
