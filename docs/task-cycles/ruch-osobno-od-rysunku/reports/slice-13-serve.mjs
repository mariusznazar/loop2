import { serveDrawings } from "../../scripts/drawings.mjs";
const s=await serveDrawings(process.argv[2]);console.log(`http://127.0.0.1:${s.address().port}/rysunki/`);
