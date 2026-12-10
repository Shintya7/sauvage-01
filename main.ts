import * as fs from "node:fs";
import * as path from "node:path";

process.umask(0o022);

const ENTRY = `Sauvage-inspired home blend (original, not the commercial formula). Makes 10 ml at 20%.

Concentrate — mix in a 10 ml amber bottle, in this order: bergamot (Calabrian) 12 drops; lavender 6 drops; Sichuan pepper 4 drops; star anise 2 drops; ambroxan 10% dilution 10 drops; vanilla absolute 3 drops. Top: bergamot's bright citrus opening. Heart: lavender softened by tingling Sichuan pepper and sweet star anise. Base: ambroxan's warm amber over vanilla.

Macerate: cap, swirl, rest 2 weeks in a cool dark place, swirling every 2-3 days. Dilute: add 8 ml perfumer's alcohol to the 2 ml concentrate for a 20% eau de toilette; rest 48 hours, then filter if cloudy.

Safety: patch-test one drop on the inner forearm and wait 24 hours. Mix in a ventilated room, away from flames — perfumer's alcohol is flammable. Store the labelled bottle cool, dark and out of reach of children.
`;

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, { encoding: "utf8", mode: 0o644 });
