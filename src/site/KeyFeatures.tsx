import { BellRing, CircleDot, Hand, House, LayoutGrid, Lightbulb, LockKeyhole, Monitor, Network, PanelsTopLeft, Settings2, Smartphone, Thermometer, Volume2, Workflow } from 'lucide-react';
import { Reveal } from './components';

export type KeyFeature = { title: string; description: string };
function iconFor(title: string) {
 if (/lighting|brightness|dimming|colour/i.test(title)) return Lightbulb;
 if (/curtain|shading|shutter|blind|slat/i.test(title)) return PanelsTopLeft;
 if (/temperature|climate/i.test(title)) return Thermometer;
 if (/audio|music|volume/i.test(title)) return Volume2;
 if (/visitor|communication|intercom/i.test(title)) return BellRing;
 if (/lock|security|entry|credentials/i.test(title)) return LockKeyhole;
 if (/knx|gateway|integration|connected/i.test(title)) return Network;
 if (/scene|routine|automation/i.test(title)) return Workflow;
 if (/screen|display|interface/i.test(title)) return Monitor;
 if (/rotary|adjustment/i.test(title)) return CircleDot;
 if (/touch|button|key/i.test(title)) return Hand;
 if (/remote|device/i.test(title)) return Smartphone;
 if (/room|home/i.test(title)) return House;
 if (/configur|settings/i.test(title)) return Settings2;
 return LayoutGrid;
}
export default function KeyFeatures({features}:{features:KeyFeature[]}) {
 return <section className="dp-features dp-section" aria-labelledby="dp-features-title"><div className="s-container"><Reveal className="dp-heading"><p className="dp-label">PRODUCT HIGHLIGHTS</p><h2 id="dp-features-title">Key Features</h2></Reveal><div className="dp-feature-grid dp-feature-grid--five">{features.map(feature=>{const Icon=iconFor(feature.title);return <div key={feature.title}><Icon size={25} strokeWidth={1.4} aria-hidden="true" /><div><h3>{feature.title}</h3><p>{feature.description}</p></div></div>;})}</div></div></section>;
}
