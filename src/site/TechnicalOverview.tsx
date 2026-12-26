import { Reveal } from './components';
export type TechnicalSpecification = { label:string; value:string };
export default function TechnicalOverview({specifications}:{specifications:TechnicalSpecification[]}) {
 return <section className="dp-section s-container dp-specifications" aria-labelledby="dp-spec-title"><Reveal className="dp-heading"><p className="dp-label">PRODUCT INFORMATION</p><h2 id="dp-spec-title">Technical Overview</h2></Reveal><dl className="dp-spec-table">{specifications.map((spec,i)=><Reveal key={spec.label} delay={(i%4)*.04}><dt>{spec.label}</dt><dd>{spec.value}</dd></Reveal>)}</dl><p className="dp-spec-note">Model-specific availability, installation and compatibility details are confirmed during consultation.</p></section>;
}
