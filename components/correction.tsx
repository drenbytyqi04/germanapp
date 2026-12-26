/** A mistake crossed out in the teacher's red, with the right word marked beside it. */
export function Correction({
  before = "",
  wrong,
  right,
  after = "",
}: {
  before?: string;
  wrong: string;
  right: string;
  after?: string;
}) {
  return (
    <p lang="de" className="font-heading text-2xl leading-relaxed font-bold sm:text-3xl">
      {before}
      <del className="text-red decoration-3">{wrong}</del>{" "}
      <ins className="bg-gold px-1.5 no-underline">{right}</ins>
      {after}
    </p>
  );
}
