"""Krishi Mitra picture icons: larger, plain pictures of real things a farmer knows (a sack, a tractor,
a phone, a wheat ear), drawn for this app on a 48 x 48 grid. Used on tiles, list rows and topic tiles.

Each icon is a list of SVG elements. Strokes are currentColor; class "t" fills a shape with a soft tint of
the icon's colour, class "s" fills it solid. Run this script to rewrite the <symbol id="p-..."> block in
docs/index.html (between the PICTOS markers).
"""
from pathlib import Path

RUPEE = lambda x, y, s=1: (f'<path d="M{x} {y} h{10*s} M{x} {y+4.5*s} h{10*s} M{x} {y} h{3.6*s} a{4.5*s} {4.5*s} 0 0 1 0 {9*s} H{x} l{8.5*s} {8*s}"/>')

P = {
    # my field from the satellite: a satellite over a ploughed field
    "satfield": ['<path class="t" d="M5 41 15 29h28l-10 12z"/>', '<path d="M5 41 15 29h28l-10 12z M12 41l9-12 M19 41l9-12 M26 41l9-12"/>',
                 '<rect class="t" x="17" y="6" width="9" height="9" rx="1.5"/>', '<path d="M9 8h6v5H9z M28 8h6v5h-6z M15 10.5h2 M26 10.5h2 M12 8v5 M31 8v5"/>',
                 '<path stroke-dasharray="2 3" d="M21.5 18l3 8"/>'],
    # what to grow: a full ear of wheat
    "wheat": ['<path d="M24 45V13 M24 39c5 0 9-2 11-6"/>', '<path class="t" d="M24 13c-3-3-3-7 0-10 3 3 3 7 0 10z"/>'] +
             [f'<path class="t" d="M24 {y+6}c-5.5 0-9-3-9-8 5.5 0 9 3 9 8z M24 {y+6}c5.5 0 9-3 9-8-5.5 0-9 3-9 8z"/>' for y in (12, 19, 26)],
    # my sown crops: a seedling coming out of the soil
    "sprout": ['<path class="t" d="M5 42c4-6 34-6 38 0z"/>', '<path d="M5 42c4-6 34-6 38 0 M24 37V20"/>',
               '<path class="t" d="M24 27c-8 0-12-5-12-12 7 0 12 4 12 12z"/>', '<path class="t" d="M24 22c0-8 5-13 13-13 0 8-5 13-13 13z"/>',
               '<path class="s" d="M14 41h2 M31 40h2"/>'],
    # weather: sun behind a rain cloud
    "weather": ['<circle class="t" cx="17" cy="15" r="6"/>', '<path d="M17 4v3 M6 15h3 M9.2 7.2l2.1 2.1 M24.8 7.2l-2.1 2.1"/>',
                '<path class="t" d="M14 34h21a7 7 0 0 0 0-14 10 10 0 0 0-19 3 5.5 5.5 0 0 0-2 11z"/>',
                '<path d="M17 39l-2 4 M25 39l-2 4 M33 39l-2 4"/>'],
    # my soil: the soil health card, soil layers on one side, results on the other
    "soilcard": ['<rect class="t" x="5" y="8" width="38" height="32" rx="3"/>', '<path d="M5 15h38"/>',
                 '<rect x="10" y="20" width="13" height="15" rx="1.5"/>', '<path d="M10 25c3-1.5 6 1.5 13 0 M10 30c3-1.5 6 1.5 13 0"/>',
                 '<path d="M28 22h10 M28 27.5h10 M28 33h6"/>', '<path class="s" d="M9 11.5h3"/>'],
    # mandi prices: a price tag with the rupee sign
    "pricetag": ['<path class="t" d="M6 24 22 8h16a2 2 0 0 1 2 2v16L24 42a3 3 0 0 1-4.2 0L6 28.2a3 3 0 0 1 0-4.2z"/>',
                 '<circle cx="33" cy="15" r="2.5"/>', RUPEE(17.5, 20, 1)],
    # sell my crop: a tied grain sack with the rupee sign
    "sack": ['<path class="t" d="M15 15c-4 6-6 14-5 21 1 5 5 6 14 6s13-1 14-6c1-7-1-15-5-21z"/>',
             '<path d="M15 15c3-2.5 15-2.5 18 0 M19 9l5 5 5-5"/>', RUPEE(19, 23, 1)],
    # sales and payments: an account book with ticked lines
    "ledger": ['<rect class="t" x="9" y="5" width="30" height="38" rx="2.5"/>', '<path d="M15 5v38"/>',
               '<path d="M20 14l2 2 3.5-3.5 M28 14.5h6 M20 23l2 2 3.5-3.5 M28 23.5h6 M20 32h14"/>'],
    # buyers and sellers board: a notice board with pinned notes
    "board": ['<rect class="t" x="5" y="7" width="38" height="27" rx="2"/>', '<path d="M14 34l-4 9 M34 34l4 9"/>',
              '<rect x="10" y="12" width="12" height="9" rx="1"/>', '<rect x="26" y="15" width="12" height="13" rx="1"/>',
              '<path class="s" d="M15.5 12.5h1 M31.5 15.5h1"/>', '<path d="M12.5 25h7 M12.5 29h5"/>'],
    # transport and storage: a loaded truck
    "truck": ['<rect class="t" x="3" y="12" width="26" height="20" rx="1.5"/>', '<path class="t" d="M29 19h8l7 8v5H29z"/>',
              '<path d="M32 22h4.5l4 4.5H32z"/>', '<circle class="s" cx="12" cy="35" r="4"/>', '<circle class="s" cx="36" cy="35" r="4"/>',
              '<path d="M9 12v-4h8v4 M18 12V7h8v5"/>'],
    # farmer experiences: two farmers talking
    "talk": ['<circle class="t" cx="14" cy="22" r="5"/>', '<circle class="t" cx="34" cy="22" r="5"/>',
             '<path d="M5 42c0-7 4-11 9-11s9 4 9 11 M25 42c0-7 4-11 9-11s9 4 9 11"/>',
             '<path class="t" d="M17 5h14a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-8l-4 3v-3h-2a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z"/>',
             '<path class="s" d="M20 10.5h1 M23.5 10.5h1 M27 10.5h1"/>'],
    # farmer producer organisation: a group of three
    "group": ['<circle class="t" cx="24" cy="14" r="5.5"/>', '<circle class="t" cx="11" cy="19" r="4.2"/>', '<circle class="t" cx="37" cy="19" r="4.2"/>',
              '<path d="M14 40c0-7 4.5-12 10-12s10 5 10 12 M3 39c0-5.5 3-9 8-9 M45 39c0-5.5-3-9-8-9"/>', '<path d="M3 43h42"/>'],
    # KVK and helpline: a mobile phone ringing
    "phone": ['<rect class="t" x="12" y="4" width="20" height="40" rx="4"/>', '<path d="M19 9h6"/>', '<circle class="s" cx="22" cy="38" r="1.7"/>',
              '<path d="M36 17a7 7 0 0 1 0 10 M40.5 13a13 13 0 0 1 0 18"/>'],
    # government schemes: a pillared government building with a flag
    "govt": ['<path class="t" d="M5 18 24 8l19 10z"/>', '<path d="M24 8V2l6 2-6 2"/>', '<path d="M9 21v15 M17 21v15 M31 21v15 M39 21v15 M5 40h38 M7 36h34"/>'],
    # universities: a graduation cap
    "cap": ['<path class="t" d="M3 19 24 10l21 9-21 9z"/>', '<path d="M12 23v9c5 5 19 5 24 0v-9 M41 21v10"/>', '<circle class="s" cx="41" cy="33" r="2"/>'],
    # farming methods and videos: a screen playing a video about a crop
    "video": ['<rect class="t" x="4" y="7" width="40" height="28" rx="3"/>', '<path class="s" d="M20 14v14l11-7z"/>', '<path d="M17 42h14 M24 35v7"/>'],
    # find the right help: a magnifying glass over a sick leaf
    "searchleaf": ['<circle class="t" cx="20" cy="20" r="13"/>', '<path stroke-width="3.2" d="M30 30l12 12"/>',
                   '<path d="M13 26c0-7 5-12 14-12 0 8-5 12-14 12z M13 26l7-6"/>', '<circle class="s" cx="23" cy="19" r="1.3"/>'],
    # orchard: a fruit tree
    "orchard": ['<circle class="t" cx="24" cy="17" r="13"/>', '<path d="M24 30v12 M24 36l-4-3.5 M24 34l4-3.5 M14 43h20"/>',
                '<circle class="s" cx="18" cy="15" r="2.2"/>', '<circle class="s" cx="29" cy="12" r="2.2"/>', '<circle class="s" cx="25" cy="22" r="2.2"/>', '<circle class="s" cx="32" cy="20" r="2.2"/>'],
    # trees and intercrops: tall poplars with a crop between them
    "poplar": ['<path class="t" d="M14 36c-5-8-5-22 0-32 5 10 5 24 0 32z"/>', '<path class="t" d="M34 36c-5-8-5-22 0-32 5 10 5 24 0 32z"/>',
               '<path d="M14 36v7 M34 36v7 M4 43h40 M24 43v-5 M24 40c-2 0-3.5-1.5-3.5-3.5 2 0 3.5 1.5 3.5 3.5z M24 40c2 0 3.5-1.5 3.5-3.5-2 0-3.5 1.5-3.5 3.5z"/>'],
    # land on share: a handshake over a field
    "handshake": ['<path class="t" d="M4 40 12 32h24l8 8z"/>', '<path d="M4 40 12 32h24l8 8z"/>',
                  '<path class="t" d="M3 15l7-3 5 11-7 3z M45 15l-7-3-5 11 7 3z"/>',
                  '<path d="M13 15.5l7-3.5c2-1 4-1 5.5.3L33 16 M15 22l3.5 3.5c1 1 2.5 1 3.5 0l1-1 M19 20l3.5 3.5 M22.5 18l3.5 3.5 c1 1 2.5 1 3.5 0l2-2"/>'],
    # year plan and money: a calendar with a crop on it
    "calendar": ['<rect class="t" x="5" y="9" width="38" height="34" rx="3"/>', '<path d="M5 18h38 M15 5v8 M33 5v8"/>',
                 '<path d="M24 38v-11 M24 32c-4 0-6-2.5-6-6 4 0 6 2.5 6 6z M24 30c0-4 2.5-6 6-6 0 3.5-2.5 6-6 6z"/>'],
    # money in general: a rupee coin
    "coin": ['<circle class="t" cx="24" cy="24" r="18"/>', '<circle cx="24" cy="24" r="13.5"/>', RUPEE(18.5, 16.5, 1.15)],
    # my details: a farmer with a turban
    "farmer": ['<circle class="t" cx="24" cy="17" r="7"/>', '<path class="t" d="M16 14c1-5 5-7 8-7s7 2 8 7c-3-1.5-13-1.5-16 0z"/>',
               '<path d="M9 43c0-9 6-14 15-14s15 5 15 14"/>'],
    # ask: a microphone
    "mic": ['<rect class="t" x="17" y="4" width="14" height="24" rx="7"/>', '<path d="M11 21a13 13 0 0 0 26 0 M24 34v8 M17 42h14"/>'],
    # a tractor
    "tractor": ['<path class="t" d="M9 25V9h11l3 16z"/>', '<path d="M23 25h13l6 5v5h-3 M30 25v-8 M9 25h3"/>',
                '<circle class="t" cx="15" cy="33" r="9"/>', '<circle cx="15" cy="33" r="3"/>', '<circle cx="37" cy="37" r="5"/>'],
    # a checklist on a clipboard
    "clipboard": ['<rect class="t" x="9" y="8" width="30" height="36" rx="3"/>', '<rect x="17" y="4" width="14" height="7" rx="2"/>',
                  '<path d="M15 21l2.5 2.5L22 19 M15 32l2.5 2.5L22 30 M26 21.5h8 M26 32.5h8"/>'],
    # ---- method topics ----
    "t-water": ['<path class="t" d="M24 4c7 9 12 15 12 22a12 12 0 0 1-24 0c0-7 5-13 12-22z"/>', '<path d="M18 28a6 6 0 0 0 6 6"/>', '<path d="M4 44c4-2 8 2 12 0s8 2 12 0 8 2 12 0"/>'],
    "t-soil": ['<path class="t" d="M3 30h42v13H3z"/>', '<path d="M3 30h42 M8 36h4 M20 38h4 M33 35h4"/>', '<path d="M30 5l-6 18"/>', '<path class="t" d="M20 21l8 3-3 8-7-4z"/>'],
    "t-residue": ['<path d="M8 42l6-22 M16 42l3-24 M24 42V16 M32 42l-3-24 M40 42l-6-22 M6 42h36"/>', '<circle cx="35" cy="13" r="9"/>', '<path d="M30 8c2 3 3 6 0 9 3-1 6 0 6 4 3-4 2-8-2-12z" class="t"/>', '<path stroke-width="2.6" d="M28.6 6.6l12.8 12.8"/>'],
    "t-pest": ['<ellipse class="t" cx="24" cy="27" rx="9" ry="12"/>', '<circle class="t" cx="24" cy="12" r="4.5"/>', '<path d="M24 16v23 M15 22l-7-4 M15 29H7 M15 35l-6 5 M33 22l7-4 M33 29h8 M33 35l6 5 M21 8l-3-4 M27 8l3-4"/>'],
    "t-income": ['<ellipse class="t" cx="17" cy="37" rx="11" ry="4"/>', '<path d="M6 37v-5c0 2.2 5 4 11 4s11-1.8 11-4v5 M6 32v-5c0 2.2 5 4 11 4s11-1.8 11-4v5"/>', '<ellipse class="t" cx="17" cy="27" rx="11" ry="4"/>', '<path d="M30 22 38 12l5 5 M43 7v10h-10" /><path d="M33 7h10"/>'],
    "t-organic": ['<path class="t" d="M4 42c2-9 9-14 20-14s18 5 20 14z"/>', '<path d="M4 42h40 M24 28V12 M24 20c-6 0-9-4-9-9 6 0 9 4 9 9z M24 17c0-6 4-9 9-9 0 6-4 9-9 9z"/>', '<path class="s" d="M14 37h2 M24 35h2 M33 38h2"/>'],
    "t-energy": ['<path class="t" d="M6 30 14 12h28l-8 18z"/>', '<path d="M6 30 14 12h28l-8 18z M10 21h28 M19 12l-5 18 M28 12l-5 18 M24 30v12 M16 42h16"/>', '<circle cx="9" cy="7" r="3"/>'],
    "t-animals": ['<path class="t" d="M14 14c-2 8 0 20 10 24 10-4 12-16 10-24-6-3-14-3-20 0z"/>', '<path d="M14 15l-9-4 3 7 M34 15l9-4-3 7 M17 8l-2-4 M31 8l2-4"/>', '<ellipse class="t" cx="24" cy="34" rx="6" ry="4.5"/>', '<circle class="s" cx="19" cy="21" r="1.6"/>', '<circle class="s" cx="29" cy="21" r="1.6"/>'],
    "t-harvest": ['<path d="M12 44V16 M12 16c-3-3-3-7 0-10 3 3 3 7 0 10z M12 24c-4 0-6-2-6-6 4 0 6 2 6 6z M12 24c4 0 6-2 6-6-4 0-6 2-6 6z"/>',
                  '<path class="t" d="M30 8c8 0 14 6 14 14H40c0-6-4-10-10-10z"/>', '<path d="M30 12 24 40"/>'],
    "t-climate": ['<rect class="t" x="9" y="4" width="8" height="28" rx="4"/>', '<circle class="t" cx="13" cy="36" r="7"/>', '<path class="s" d="M13 18v18"/>', '<path d="M22 22h10a6 6 0 0 0 0-12 8 8 0 0 0-15 2"/><path d="M26 30l-2 4 M33 30l-2 4 M40 30l-2 4"/>'],
    "t-trees": ['<path class="t" d="M24 4 12 22h6L9 34h30l-9-12h6z"/>', '<path d="M24 34v10 M14 44h20"/>'],
}

# which picture each page link uses
def build():
    out = []
    for k, els in P.items():
        els = [e.replace('class="t"', 'fill="currentColor" fill-opacity=".2"').replace('class="s"', 'fill="currentColor"') for e in els]
        out.append(f'<symbol id="p-{k}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">{"".join(els)}</symbol>')
    return "\n".join(out)

if __name__ == "__main__":
    f = Path(__file__).resolve().parent.parent / "docs" / "index.html"
    s = f.read_text()
    block = "<!--PICTOS-->\n" + build() + "\n<!--/PICTOS-->"
    if "<!--PICTOS-->" in s:
        a, b = s.index("<!--PICTOS-->"), s.index("<!--/PICTOS-->") + len("<!--/PICTOS-->")
        s = s[:a] + block + s[b:]
    else:
        i = s.index("</svg>")  # the first <svg> holds the icon symbols
        s = s[:i] + block + "\n" + s[i:]
    f.write_text(s)
    print(len(P), "pictures")
