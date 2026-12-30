// Written by tools/build_data.py from real model output.
const POSTS = [
 {
  "name": "Coffee grinder",
  "parts": [
   [
    "የቡና መፍጫ ማሽን",
    "product"
   ],
   [
    "\n",
    null
   ],
   [
    "በኤሌክትሪክ",
    null
   ],
   [
    " ",
    null
   ],
   [
    "የሚሰራ",
    null
   ],
   [
    "\n",
    null
   ],
   [
    "ዋጋ",
    "price"
   ],
   [
    "፦ ",
    null
   ],
   [
    "2,800 ብር",
    "price"
   ],
   [
    "\n",
    null
   ],
   [
    "አድራሻ",
    null
   ],
   [
    "፦ ",
    null
   ],
   [
    "መገናኛ መሰረት ደፋር ህንፃ",
    "place"
   ]
  ],
  "english": [
   "Coffee grinding machine",
   "2,800 birr",
   "Meseret Defar building, Megenagna"
  ],
  "note": ""
 },
 {
  "name": "Running shoes",
  "parts": [
   [
    "Nike Air Max",
    "product"
   ],
   [
    "\n",
    null
   ],
   [
    "Size",
    null
   ],
   [
    " ",
    null
   ],
   [
    "40",
    null
   ],
   [
    ", ",
    null
   ],
   [
    "41",
    null
   ],
   [
    ", ",
    null
   ],
   [
    "42",
    null
   ],
   [
    ", ",
    null
   ],
   [
    "43",
    null
   ],
   [
    "\n",
    null
   ],
   [
    "Price 4500 birr",
    "price"
   ],
   [
    "\n",
    null
   ],
   [
    "አድራሻ",
    null
   ],
   [
    " ",
    null
   ],
   [
    "ፒያሳ",
    "place"
   ]
  ],
  "english": [
   "Nike Air Max",
   "4,500 birr",
   "Piassa"
  ],
  "note": ""
 },
 {
  "name": "Blender",
  "parts": [
   [
    "Silver Crest ጁስ መፍጫ",
    "product"
   ],
   [
    "\n",
    null
   ],
   [
    "ባለ",
    null
   ],
   [
    " ",
    null
   ],
   [
    "2",
    null
   ],
   [
    " ",
    null
   ],
   [
    "ሊትር",
    null
   ],
   [
    "\n",
    null
   ],
   [
    "ዋጋ 3,200 ብር",
    "price"
   ],
   [
    "\n",
    null
   ],
   [
    "አድራሻ",
    null
   ],
   [
    " ",
    null
   ],
   [
    "ቦሌ መድሃኒአለም",
    "place"
   ]
  ],
  "english": [
   "Silver Crest juice blender",
   "3,200 birr",
   "Bole Medhanealem"
  ],
  "note": ""
 },
 {
  "name": "Handbag",
  "parts": [
   [
    "የሴቶች ቦርሳ",
    "product"
   ],
   [
    "\n",
    null
   ],
   [
    "ኦሪጅናል",
    null
   ],
   [
    " ",
    null
   ],
   [
    "ሌዘር",
    null
   ],
   [
    "\n",
    null
   ],
   [
    "1800 ብር",
    "price"
   ],
   [
    "\n",
    null
   ],
   [
    "ሜክሲኮ ኮሜርስ ጀርባ",
    "place"
   ]
  ],
  "english": [
   "Women's bag",
   "1,800 birr",
   "Mexico, behind Comerce"
  ],
  "note": ""
 },
 {
  "name": "Used phone",
  "parts": [
   [
    "Samsung A54",
    "product"
   ],
   [
    " ",
    null
   ],
   [
    "ለሽያጭ",
    null
   ],
   [
    "\n",
    null
   ],
   [
    "128",
    null
   ],
   [
    "GB",
    null
   ],
   [
    ", ",
    null
   ],
   [
    "8",
    null
   ],
   [
    "GB",
    null
   ],
   [
    " ",
    null
   ],
   [
    "RAM",
    null
   ],
   [
    "\n",
    null
   ],
   [
    "ትንሽ",
    null
   ],
   [
    " ",
    null
   ],
   [
    "ያገለገለ",
    null
   ],
   [
    "\n",
    null
   ],
   [
    "22,000 ብር",
    "price"
   ],
   [
    "\n",
    null
   ],
   [
    "4",
    null
   ],
   [
    " ",
    null
   ],
   [
    "ኪሎ",
    null
   ]
  ],
  "english": [
   "Samsung A54",
   "22,000 birr",
   null
  ],
  "note": "The model missed the place here. 4 ኪሎ (Arat Kilo) is a neighbourhood in Addis Ababa."
 }
];
// Chance (%) of no purchase in 30 days, by days since the last one (0 to 30).
const INACTIVITY = [18, 18, 19, 21, 23, 24, 25, 26, 26, 26, 26, 30, 39, 39, 41, 41, 41, 44, 46, 46, 51, 51, 50, 54, 55, 55, 54, 54, 54, 54, 54];
