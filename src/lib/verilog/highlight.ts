const ESC: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
};

function esc(s: string): string {
  return s.replace(/[&<>"]/g, (c) => ESC[c] ?? c);
}

export function highlightVerilog(src: string): string {
  const text = src.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const re =
    /(\/\/[^\n]*)|(\/\*[\s\S]*?\*\/)|(`[^\n]*)|("(?:\\.|[^"\\])*")|(\$[A-Za-z_][A-Za-z0-9_$]*)|(\d*'s?[hHbBdDoO][0-9a-fA-FxXzZ_]+|'[01xXzZ]|\b\d+\b)|(\b(?:module|endmodule|input|output|inout|wire|reg|logic|bit|integer|signed|unsigned|parameter|localparam|always|always_ff|always_comb|always_latch|initial|assign|begin|end|if|else|case|casex|casez|endcase|default|for|forever|repeat|while|posedge|negedge|or|and|not|typedef|enum|unique|priority)\b)|([A-Za-z_][A-Za-z0-9_$]*)|([^\s])/g;
  let out = "";
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out += esc(text.slice(last, m.index));
    const [full, comment, block, dir, str, sys, num, kw, , other] = m;
    if (comment || block) out += `<span class="tok-cmt">${esc(full)}</span>`;
    else if (dir) out += `<span class="tok-dir">${esc(full)}</span>`;
    else if (str) out += `<span class="tok-str">${esc(full)}</span>`;
    else if (sys) out += `<span class="tok-sys">${esc(full)}</span>`;
    else if (num) out += `<span class="tok-num">${esc(full)}</span>`;
    else if (kw) out += `<span class="tok-kw">${esc(full)}</span>`;
    else if (m[8]) out += `<span class="tok-id">${esc(full)}</span>`;
    else out += esc(other ?? full);
    last = m.index + full.length;
  }
  if (last < text.length) out += esc(text.slice(last));
  return out;
}
