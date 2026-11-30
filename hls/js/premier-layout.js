// Unit facts: project reference materials; editorial copy describes possible uses.
const unitChoices = {
  "102": {
    "file": "102",
    "type": "102",
    "count": "56",
    "exclusive": "102.64",
    "supply": "134.79",
    "rooms": "침실 4개 · 욕실 2개",
    "tips": [
      "침실 4개와 별도 다용도실로 실속 있는 구성",
      "3Bay 탑상형 설계와 드레스룸·파우더룸"
    ],
    "headline": "네 개의 침실로 나누는 생활",
    "description": "가족 각자의 방부터 독립된 서재까지. 침실 4개의 쓰임을 정하고 별도 다용도실의 위치도 함께 살펴보세요.",
    "layout": "3베이 · 탑상형",
    "features": [
      "침실 4개 · 다용도실",
      "드레스룸 · 파우더룸"
    ]
  },
  "112": {
    "file": "112",
    "type": "112",
    "count": "78",
    "exclusive": "112.10",
    "supply": "144.88",
    "rooms": "침실 4개 · 욕실 2개 · 알파룸",
    "tips": [
      "침실 4개와 알파룸으로 여유로운 공간 구성",
      "5Bay 판상형 설계와 현관·주방 팬트리"
    ],
    "headline": "함께하는 공간, 각자의 공간",
    "description": "침실 4개와 알파룸을 갖춰 개인 공간의 선택지를 넓혔습니다. 현관과 주방의 팬트리로 수납 동선도 함께 계획해 보세요.",
    "layout": "5베이 · 판상형",
    "features": [
      "침실 4개 · 알파룸",
      "현관 · 주방 팬트리"
    ]
  },
  "120": {
    "file": "120",
    "type": "120",
    "count": "77",
    "exclusive": "120.34",
    "supply": "156.68",
    "rooms": "침실 4개 · 욕실 2개",
    "tips": [
      "침실 4개로 가족 각자의 공간감을 여유롭게",
      "5Bay 판상형 설계와 현관 팬트리·별도 팬트리"
    ],
    "headline": "여유로운 면적에 담는 가족의 일상",
    "description": "침실 4개를 가족의 생활에 맞게 배치해 보세요. 현관 팬트리와 별도 팬트리로 공간의 쓰임을 더할 수 있습니다.",
    "layout": "5베이 · 판상형",
    "features": [
      "침실 4개",
      "현관 · 별도 팬트리"
    ]
  },
  "84a": {
    "file": "84a",
    "type": "84A",
    "count": "291",
    "exclusive": "84.35",
    "supply": "109.72",
    "rooms": "침실 3개 · 욕실 2개",
    "tips": [
      "현관 팬트리와 드레스룸으로 넉넉한 수납",
      "4Bay 판상형 설계와 별도의 파우더룸"
    ],
    "headline": "수납까지 생각한 균형 있는 일상",
    "description": "현관에서 침실까지, 자주 쓰는 물건은 가까이 두고 생활 공간은 여유롭게 사용해 보세요.",
    "layout": "4베이 · 판상형",
    "features": [
      "현관 팬트리",
      "드레스룸 · 파우더룸"
    ]
  },
  "84b": {
    "file": "84b",
    "type": "84B",
    "count": "136",
    "exclusive": "84.44",
    "supply": "110.17",
    "rooms": "침실 3개 · 욕실 2개 · 알파룸",
    "tips": [
      "알파룸으로 가족의 생활에 맞춘 공간 활용",
      "4.5Bay 판상형 설계와 안방 드레스룸"
    ],
    "headline": "방 하나의 가능성을 더하다",
    "description": "침실과 별개로 마련된 알파룸. 일하는 시간과 쉬는 시간을 나누는 공간으로 계획해 보세요.",
    "layout": "4.5베이 · 판상형",
    "features": [
      "알파룸",
      "안방 드레스룸"
    ]
  },
  "84c": {
    "file": "84c",
    "type": "84C",
    "count": "412",
    "exclusive": "84.14",
    "supply": "109.67",
    "rooms": "침실 3개 · 욕실 2개",
    "tips": [
      "현관·주방 팬트리로 공간마다 실속 있는 수납",
      "4Bay 판상형 설계와 드레스룸·파우더룸"
    ],
    "headline": "생활 곳곳에 수납의 자리를",
    "description": "현관과 주방에 나뉜 팬트리로 생활용품과 식재료를 정리하고, 침실의 수납까지 함께 살펴보세요.",
    "layout": "4베이 · 판상형",
    "features": [
      "현관 · 주방 팬트리",
      "드레스룸 · 파우더룸"
    ]
  },
  "84d": {
    "file": "84d",
    "type": "84D",
    "count": "89",
    "exclusive": "84.44",
    "supply": "110.41",
    "rooms": "침실 3개 · 욕실 2개 · 알파룸",
    "tips": [
      "알파룸으로 서재부터 취미 공간까지 다양하게",
      "4.5Bay 판상형 설계와 드레스룸·파우더룸"
    ],
    "headline": "취향을 담을 나만의 여유",
    "description": "서재나 취미 공간이 필요하다면 알파룸에 주목해 보세요. 침실과 분리해 원하는 생활을 더할 수 있습니다.",
    "layout": "4.5베이 · 판상형",
    "features": [
      "알파룸",
      "드레스룸 · 파우더룸"
    ]
  },
  "84e": {
    "file": "84e",
    "type": "84E",
    "count": "301",
    "exclusive": "84.55",
    "supply": "111.03",
    "rooms": "침실 3개 · 욕실 2개 · 알파룸 1개",
    "tips": [
      "알파룸으로 가족의 생활에 맞춘 공간 활용",
      "4.5Bay 판상형 설계와 현관 팬트리·드레스룸"
    ],
    "headline": "가족의 변화에 맞춘 공간",
    "description": "침실 3개에 알파룸을 더한 구성입니다. 가족의 생활에 맞춰 방의 쓰임을 계획하고 현관 수납도 함께 확인해 보세요.",
    "layout": "4.5베이 · 판상형",
    "features": [
      "알파룸 1개",
      "현관 팬트리 · 드레스룸"
    ]
  },
  "84f": {
    "file": "84f",
    "type": "84F",
    "count": "83",
    "exclusive": "84.82",
    "supply": "111.76",
    "rooms": "침실 3개 · 욕실 2개 · 알파룸 2개",
    "tips": [
      "두 개의 알파룸으로 가족마다 필요한 공간을",
      "5Bay 판상형 설계와 드레스룸·파우더룸"
    ],
    "headline": "두 개의 알파룸, 넓어지는 선택",
    "description": "재택근무 공간과 취미 공간을 각각 구상해 보세요. 두 개의 알파룸이 서로 다른 생활을 담아줍니다.",
    "layout": "5베이 · 판상형",
    "features": [
      "알파룸 2개",
      "드레스룸 · 파우더룸"
    ]
  },
  "84g": {
    "file": "84g",
    "type": "84G",
    "count": "19",
    "exclusive": "84.32",
    "supply": "111.25",
    "rooms": "침실 3개 · 욕실 2개",
    "tips": [
      "현관 팬트리와 별도 팬트리로 넉넉한 수납",
      "4Bay 판상형 설계와 드레스룸·파우더룸"
    ],
    "headline": "물건의 자리까지 세심하게",
    "description": "현관 팬트리와 별도 팬트리를 갖춘 구성입니다. 사용 빈도와 용도에 따라 수납을 나누는 생활을 계획해 보세요.",
    "layout": "4베이 · 판상형",
    "features": [
      "현관 · 별도 팬트리",
      "드레스룸 · 파우더룸"
    ]
  }
};
const areas = {
  "84a": "84.35", "84b": "84.44", "84c": "84.14", "84d": "84.44", "84e": "84.55",
  "84f": "84.82", "84g": "84.32", "102": "102.64", "112": "112.10", "120": "120.34"
};
const rooms = { living: "거실", kitchen: "주방", bed: "침실" };
const galleryUnits = {
  "84b": ["4.5베이", "136세대", "거실의 채광과 식탁에서 주방으로 이어지는 동선을 살펴보세요."],
  "84c": ["4베이", "412세대", "거실에서 보이는 식탁의 위치와 침실 배치를 함께 비교해 보세요."]
};
let currentUnit = "84b";
let currentRoom = "living";
function renderGallery() {
  const type = currentUnit.toUpperCase();
  const [layout, homes, description] = galleryUnits[currentUnit];
  const image = document.querySelector("#gallery-image");
  image.src = "./images/" + currentUnit + "-" + currentRoom + ".jpg";
  image.alt = type + " 견본주택 " + rooms[currentRoom];
  document.querySelector("#gallery-caption").textContent = type + " · " + rooms[currentRoom];
  document.querySelector("#gallery-count").textContent = "0" + (Object.keys(rooms).indexOf(currentRoom) + 1) + " / 03";
  document.querySelector("#gallery-title").textContent = type + " · " + layout + " 판상형";
  document.querySelector("#gallery-copy").textContent = homes + "로 구성된 " + type + " 타입입니다. " + description;
  for (const button of document.querySelectorAll("[data-room], [data-unit-gallery]")) {
    const room = button.dataset.room;
    const selected = room ? room === currentRoom : button.dataset.unitGallery === currentUnit;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  }
}
for (const button of document.querySelectorAll("[data-room], [data-unit-gallery]")) {
  button.addEventListener("click", () => {
    if (button.dataset.unitGallery) currentUnit = button.dataset.unitGallery;
    else currentRoom = button.dataset.room;
    renderGallery();
  });
}
for (const button of document.querySelectorAll("[data-plan]")) {
  button.addEventListener("click", () => {
    const key = button.dataset.plan;
    const type = key.toUpperCase();
    const image = document.getElementById("plan-image");
    image.src = "./images/" + key + ".png?v=plan-only-1";
    image.alt = type + " 타입 평면도";
    document.getElementById("plan-title").textContent = parseInt(key, 10) + "㎡ · " + type;
    renderUnitChoice(key);
    for (const item of document.querySelectorAll("[data-plan]")) {
      const selected = item === button;
      item.classList.toggle("selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    }
  });
}

function renderUnitChoice(key) {
  const unit = unitChoices[key];
  document.getElementById("plan-type").textContent = unit.type;
  document.getElementById("plan-area").textContent = unit.exclusive + "㎡";
  document.getElementById("plan-supply").textContent = unit.supply + "㎡";
  document.getElementById("plan-homes").textContent = unit.count + "세대";
  document.getElementById("plan-headline").textContent = unit.headline;
  document.getElementById("plan-description").textContent = unit.description;
  document.getElementById("plan-layout").textContent = unit.layout;
  document.getElementById("plan-rooms").textContent = unit.rooms;
  document.getElementById("plan-feature-space").textContent = unit.features[0];
  document.getElementById("plan-feature-storage").textContent = unit.features[1];
}
renderUnitChoice("84a");
