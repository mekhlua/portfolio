"""Save the Amharic model's real output for the example posts on the home page.

Run inside the amharic-E-commerce-data-extractor folder:
    .venv/bin/python ~/portfolio/tools/save_amharic.py > ~/portfolio/tools/amharic.json
"""
import json, sys
sys.path.insert(0, ".")
from src.extract import Extractor, to_entities
from src.preprocessing import normalize_text, tokenize

# Made-up posts, so no real shop's phone number is shown.
POSTS = {
    "Coffee grinder": "የቡና መፍጫ ማሽን\nበኤሌክትሪክ የሚሰራ\nዋጋ፦ 2,800 ብር\nአድራሻ፦ መገናኛ መሰረት ደፋር ህንፃ",
    "Running shoes": "Nike Air Max\nSize 40, 41, 42, 43\nPrice 4500 birr\nአድራሻ ፒያሳ",
    "Baby carrier": "የህፃናት ማቀፊያ\nለመጠቀም ምቹ የሆነ\nዋጋ 1500\nውስን ፍሬ ነው ያለው",
    "Blender": "Silver Crest ጁስ መፍጫ\nባለ 2 ሊትር\nዋጋ 3,200 ብር\nአድራሻ ቦሌ መድሃኒአለም",
    "Handbag": "የሴቶች ቦርሳ\nኦሪጅናል ሌዘር\n1800 ብር\nሜክሲኮ ኮሜርስ ጀርባ",
    "Used phone": "Samsung A54 ለሽያጭ\n128GB, 8GB RAM\nትንሽ ያገለገለ\n22,000 ብር\n4 ኪሎ",
    "Sofa": "ባለ 7 መቀመጫ ሶፋ\nከነ ጠረጴዛው\nዋጋ 65,000 ብር\nነፃ ማድረሻ በአዲስ አበባ",
}
ex = Extractor(); out = []
for name, text in POSTS.items():
    text = "\n".join(normalize_text(l) for l in text.splitlines())
    tokens = tokenize(normalize_text(text))
    tags = [ex.model.config.id2label[i] for i in ex.word_probabilities([tokens])[0].argmax(-1).tolist()]
    pos, parts = 0, []
    for tok, tag in zip(tokens, tags):
        s = text.index(tok, pos)
        if s > pos: parts.append([text[pos:s], "O"])
        parts.append([tok, tag]); pos = s + len(tok)
    out.append({"name": name, "parts": parts, "entities": to_entities(tokens, tags)})
print(json.dumps(out, ensure_ascii=False))
