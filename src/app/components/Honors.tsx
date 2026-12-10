import type { Honor } from "@/types/resume";
import { Fragment } from "react/jsx-runtime";

export default function Honors( {honors} : {honors: Honor[]}) {
 

  return (
   <dl className="honors">
    {honors.map (({honor, date}) => (
      <Fragment key={honor}>
      <dt>{honor}</dt>
      <dd>{date}</dd>
      </Fragment>   
    ))}
   </dl>
  );
}
