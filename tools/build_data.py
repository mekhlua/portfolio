"""Turn the saved model outputs into data.js. Run: python3 tools/build_data.py"""
import json
from pathlib import Path
HERE = Path(__file__).parent
KINDS = {"PRODUCT": "product", "PRICE": "price", "LOC": "place"}
# Shown on the page: English meaning of each result, written by hand.
SHOW = {
    "Coffee grinder": ["Coffee grinding machine", "2,800 birr", "Meseret Defar building, Megenagna"],
    "Running shoes": ["Nike Air Max", "4,500 birr", "Piassa"],
    "Blender": ["Silver Crest juice blender", "3,200 birr", "Bole Medhanealem"],
    "Handbag": ["Women's bag", "1,800 birr", "Mexico, behind Comerce"],
    "Used phone": ["Samsung A54", "22,000 birr", None],
}
NOTES = {"Used phone": "The model missed the place here. 4 ኪሎ (Arat Kilo) is a neighbourhood in Addis Ababa."}
posts = []
for post in json.loads((HERE / "amharic.json").read_text()):
    if post["name"] not in SHOW: continue
    parts, gap = [], ""
    for text, tag in post["parts"]:
        kind = KINDS.get(tag[2:])
        if kind is None and not text.strip(" ") : gap += text; continue
        if tag.startswith("I-") and parts and parts[-1][1] == kind: parts[-1][0] += gap + text
        else:
            if gap: parts.append([gap, None])
            parts.append([text, kind])
        gap = ""
    if gap: parts.append([gap, None])
    posts.append({"name": post["name"], "parts": parts, "english": SHOW[post["name"]], "note": NOTES.get(post["name"], "")})
inactivity = [18,18,19,21,23,24,25,26,26,26,26,30,39,39,41,41,41,44,46,46,51,51,50,54,55,55,54,54,54,54,54]
(HERE.parent / "data.js").write_text(
    "// Written by tools/build_data.py from real model output.\n"
    f"const POSTS = {json.dumps(posts, ensure_ascii=False, indent=1)};\n"
    "// Chance (%) of no purchase in 30 days, by days since the last one (0 to 30).\n"
    f"const INACTIVITY = {json.dumps(inactivity)};\n")
print([(p["name"], [x for x in p["parts"] if x[1]]) for p in posts])
