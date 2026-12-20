import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const name = readdirSync('/input')[0];
const b = readFileSync('/input/' + name);
let out = Buffer.allocUnsafe(b.length + 64);
let o = 0;
let pos = 0;
let c0 = 0;
let c1 = 0;
let head = 0;
let rem = 0;

function emit(valid: boolean) {
  if (o + 11 > out.length) {
    const next = Buffer.allocUnsafe(out.length * 2 + 64);
    out.copy(next);
    out = next;
  }
  out[o++] = c0 && c1 ? c0 : 88;
  out[o++] = c0 && c1 ? c1 : 88;
  out[o++] = 32;
  if (valid) {
    out[o++] = 86; out[o++] = 65; out[o++] = 76; out[o++] = 73; out[o++] = 68;
  } else {
    out[o++] = 73; out[o++] = 78; out[o++] = 86; out[o++] = 65; out[o++] = 76; out[o++] = 73; out[o++] = 68;
  }
  out[o++] = 10;
}

for (let i = 0; i < b.length; i++) {
  let c = b[i];
  if (c === 10) {
    emit(pos >= 15 && pos <= 34 && (rem * 27 + head) % 97 === 1);
    pos = 0; c0 = 0; c1 = 0; head = 0; rem = 0;
    continue;
  }
  if (c === 32) continue;
  if (c >= 97 && c <= 122) c -= 32;
  if (pos < 2) {
    if (c < 65 || c > 90) {
      if (pos === 0) c0 = 0; else c1 = 0;
      const nl = b.indexOf(10, i);
      i = nl === -1 ? b.length : nl - 1;
      pos = 99;
      continue;
    }
    if (pos === 0) { c0 = c; head = c - 55; }
    else { c1 = c; head = head * 100 + c - 55; }
  } else if (pos < 4) {
    if (c < 48 || c > 57) {
      const nl = b.indexOf(10, i);
      i = nl === -1 ? b.length : nl - 1;
      pos = 99;
      continue;
    }
    head = head * 10 + c - 48;
  } else if (pos < 34) {
    if (c >= 48 && c <= 57) rem = rem * 10 + c - 48;
    else if (c >= 65 && c <= 90) rem = rem * 100 + c - 55;
    else {
      const nl = b.indexOf(10, i);
      i = nl === -1 ? b.length : nl - 1;
      pos = 99;
      continue;
    }
    if (rem > 10000000) rem %= 97;
  } else {
    const nl = b.indexOf(10, i);
    i = nl === -1 ? b.length : nl - 1;
    pos = 99;
    continue;
  }
  pos++;
}
if (b.length && b[b.length - 1] !== 10) emit(pos >= 15 && pos <= 34 && (rem * 27 + head) % 97 === 1);
writeFileSync('/output/' + name.slice(0, -3) + '.out', out.subarray(0, o));
