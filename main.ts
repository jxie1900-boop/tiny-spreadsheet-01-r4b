// r4: the spreadsheet engine is Brotli-compressed in file "p".
// This stub reads it back, decompresses it and evaluates it.
import * as F from 'node:fs';
import { brotliDecompressSync as B } from 'node:zlib';
const p = B(F.readFileSync(new URL('p', import.meta.url)));
eval(p + '');
