// Which air a place has. No drawing in here, so the tool can read it too.
export type Weather = 'clear' | 'mist' | 'dust' | 'smog' | 'rain' | 'storm' | 'snow';
export const WEATHERS: Weather[] = ['clear', 'mist', 'dust', 'smog', 'rain', 'storm', 'snow'];
type Place = { name: string; tags?: string[]; inside?: boolean };
/** What hangs in the air of a place when the script says nothing: mist by water and trees, dust on sand, smoke in town. */
export const weatherOf = (p: Place): Weather => { const T = [p.name, ...(p.tags ?? [])].join(' ').toLowerCase(); return p.inside ? 'clear' : /desert|sand|dirt|quarry|mine|building.site|gravel/.test(T) ? 'dust' : /sea\b|harbour|port\b|beach|river|lake|forest|shrine|park|mountain|farm|village|field/.test(T) ? 'mist' : /city|street|town|market|station|factory|road|taxi/.test(T) ? 'smog' : 'clear'; };
