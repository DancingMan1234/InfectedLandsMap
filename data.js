
//  MAP DATA 

window.MAP_CONFIG = {
  title: "Infected Lands Interactive Map FOR FM 😈",
  creator: "Discord: @LucklessLeaf625, Roblox: @DancingMan1234",
  version: "1.9",

  // Your map image (a top-down screenshot/render of your game world).
  image: "map.png",
  imageWidth: 1235,   // pixel size of the image
  imageHeight: 1236,

  // The Roblox world coordinates (in studs) that the image's EDGES represent.
  // Top of the image = minZ (north is -Z in Roblox), left = minX.
  // Tip: in Studio, put a Part at each corner of your map and read its Position.
  world: { minX: -1000, maxX: 1000, minZ: -1000, maxZ: 1000 },

  minZoom: -2,
  maxZoom: 2,
};

// Categories are grouped in the sidebar. `color` is the pin colour, `icon` is any emoji
// (or swap for an image URL later).
window.MAP_CATEGORIES = [
  { id: "GreenCrate",  group: "Lootable",       name: "Army Crate",  icon: "🪖", color: "#664c26" },
  { id: "TanCrate",    group: "Lootable",       name: "Weapon Crate",    icon: "🔫", color: "#3b82f6" },
  { id: "ClothesRacks",  group: "Lootable",       name: "Clothing Rack", icon: "👕", color: "#f59e0b" },
  { id: "MedicalSupply",    group: "Lootable", name: "Medical Shelves/Crate",    icon: "💊", color: "#da403b" },
  { id: "GunStore",    group: "Lootable", name: "Gun Store / Gun Store Crates",    icon: "⚔️", color: "#634000" },
  { id: "PoliceStation",    group: "Lootable", name: "Police Station / Police Crates",    icon: "🚔", color: "#223c92" },

  { id: "HardwareStore",    group: "POI", name: "Hardware Store",    icon: "🛠️", color: "#cec54b" },
  { id: "MedicalStore",    group: "POI", name: "Medical Store",    icon: "🩺", color: "#da403b" },
  { id: "FoodStore",    group: "POI", name: "Food Store",    icon: "🍗", color: "#68c7a2" },
  { id: "LockedRooms",    group: "POI", name: "Locked Rooms",    icon: "🔒", color: "#13151a" }
]

// x / z are Roblox world positions. `id` must be unique and never change

window.MAP_MARKERS = [
  {"id":"GreenCrate_mwx6oiok","type":"GreenCrate","name":"Watchtower","x":454,"z":140,"desc":"On top, on the balcony"},
  {"id":"GreenCrate_mwx6ok5u","type":"GreenCrate","name":"Watchtower","x":611,"z":-245,"desc":"On top, on the balcony"},
  {"id":"GreenCrate_mwx6om6k","type":"GreenCrate","name":"Watchtower","x":-536,"z":-210,"desc":"On top, on the balcony"},

  {"id":"TanCrate_mwx6pj34","type":"TanCrate","name":"Watchtower","x":591,"z":-242,"desc":"Underneath, Next to the ladder"},
  {"id":"TanCrate_mwx6pk6s","type":"TanCrate","name":"Watchtower","x":473,"z":149,"desc":"Underneath, Next to the ladder"},
  {"id":"TanCrate_mwx6pnrn","type":"TanCrate","name":"Watchtower","x":-526,"z":-209,"desc":"Underneath, Next to the ladder"},

  {"id":"ClothesRacks_mwx6qzsc","type":"ClothesRacks","name":"Clothing Store","x":568,"z":-681,"desc":"5 Clothing racks, inside the corner store."},


  {"id":"GreenCrate_mwx6t64q","type":"GreenCrate","name":"Checkpoint Delta","x":419,"z":509,"desc":"1x"},
  {"id":"GreenCrate_mwx6tdcl","type":"GreenCrate","name":"Checkpoint Alpha","x":296,"z":-711,"desc":"1x"},
  {"id":"GreenCrate_mwx6thes","type":"GreenCrate","name":"Checkpoint Charlie","x":-242,"z":-447,"desc":"1x"},
  {"id":"GreenCrate_mwx6tqhx","type":"GreenCrate","name":"Checkpoint Bravo","x":-334,"z":711,"desc":"1x"},


  {"id":"HardwareStore_mwx6v4he","type":"HardwareStore","name":"Southpoint Hardware Store","x":591,"z":-691,"desc":"5x Shelves, Nearest building to Fire Station"},
  {"id":"MedicalStore_mwyvhfgo","type":"MedicalStore","name":"Shopping Centre Medical Store","x":-93,"z":574,"desc":"8x Medical Shelves, Second Store from the left."},
  {"id":"FoodStore_mwyvmogz","type":"FoodStore","name":"Shopping Centre Food Store","x":-64,"z":583,"desc":"First Building on the Right"},

  {"id":"HardwareStore_mwx6vpcw","type":"HardwareStore","name":"Shopping Centre Hardware Store","x":-74,"z":574,"desc":"4x Hardware Shelves, Second from the right"},
  {"id":"GunStore_mwy7tiiq","type":"GunStore","name":"Southpoint Gun Store","x":553,"z":-680,"desc":"8x GS Shelves, 3x GS Displays, 3x Weapon Crates"},

  {"id":"MedicalStore_mwx70ygz","type":"MedicalStore","name":"Southpoint Pharmacy","x":569,"z":-668,"desc":"Pharmacy next to the Police Station"},

  {"id":"GreenCrate_mwx778yp","type":"GreenCrate","name":"Airfield Army Crate","x":297,"z":-335,"desc":"1x, in the Westmost Hangar"},
  {"id":"TanCrate_mwx78kj7","type":"TanCrate","name":"Airfield Weapon Crates","x":309,"z":-339,"desc":"5x, 3 in the South Hangar, Two in the West Hangar"},

  {"id":"MedicalSupply_mwx7dkys","type":"MedicalSupply","name":"Evac Point MedCase","x":54,"z":-287,"desc":"Behind the Ambulance in the centre"},
  {"id":"GreenCrate_mwx7f5gh","type":"GreenCrate","name":"Evac Point Army Crate","x":61,"z":-286,"desc":"1x, Centermost Green Tent"},
  {"id":"TanCrate_mwy6afr5","type":"TanCrate","name":"Evac Point Weapon Crate","x":70,"z":-286,"desc":"2x, One between helipad and crashed heli, other in the south-eastern Green Tent"},

  {"id":"FoodStore_mwx7l20t","type":"FoodStore","name":"Southpoint Food Maket","x":466,"z":-692,"desc":""},
  {"id":"FoodStore_mwx7lwlk","type":"FoodStore","name":"Southpoint Diner","x":481,"z":-692,"desc":""},

  {"id":"GreenCrate_mwy68rzf","type":"GreenCrate","name":"Radio Tower Army Crate","x":-819,"z":245,"desc":"6x(!!!), Three on the ground, Three on the first level."},

  {"id":"GunStore_mwy6ozoo","type":"GunStore","name":"Pineville Gun store","x":-685,"z":73,"desc":"2x GS Lockers, 8x GS Shelves, 4x GS Displays"},

  {"id":"HardwareStore_mwy6u9tn","type":"HardwareStore","name":"Pineville Hardware Store","x":-682,"z":-10,"desc":"Store is a bit generous, its one shelf. first store next to the humvee"},
  {"id":"TanCrate_mwy6v0dg","type":"TanCrate","name":"Pineville Humvee Crate","x":-683,"z":-25,"desc":"1x, Hidden behind the humvee next to the diner"},
  {"id":"FoodStore_mwy78rsf","type":"FoodStore","name":"Pineville Diner","x":-675,"z":-28,"desc":"Full Diner, Gas station next door for a little bit more food"},
  {"id":"MedicalSupply_mwygyoq4","type":"MedicalSupply","name":"Hospital","x":-60,"z":49,"desc":"17x 2 per room upstairs, 5 downstairs"},
  {"id":"MedicalStore_mwygz794","type":"MedicalStore","name":"Hospital","x":-70,"z":52,"desc":"Filled with Medical Crates"},
  {"id":"GreenCrate_mwyu1c4a","type":"GreenCrate","name":"Louisville Park Army Crate","x":115,"z":177,"desc":"1x, Inside the Centre Green Tent"},
  {"id":"GreenCrate_mwyva8td","type":"GreenCrate","name":"Crashed Plane Army Crate","x":-429,"z":100,"desc":"2x, One towards the back of the plane in the grass, one underneath the sunshade."},

  {"id":"HardwareStore_mwyuc00r","type":"HardwareStore","name":"Louisville Corner Hardware Store","x":90,"z":144,"desc":"15x Hardware shelves, Last building in the line "},
  {"id":"LockedRooms_mwyusi9p","type":"LockedRooms","name":"Louisville Police Station Armory","x":60,"z":178,"desc":"Requires Police Keycard. 5x Police Chests, 4x Police Lockers, 3x Blue Lockers, 3x Weapon Crates, 5x Ammo Crates, 1x Medical Crate"},
  {"id":"GunStore_mwyvrsqj","type":"GunStore","name":"Mayfield Gun Store","x":427,"z":670,"desc":"14x GS Shelves"},
  {"id":"LockedRooms_mwyvsss4","type":"LockedRooms","name":"Mayfield Gun Store Locked Room","x":412,"z":670,"desc":"5x GS Displays, 3x GS Shelves, 1x GS Locker"},
  {"id":"LockedRooms_mx1837t6","type":"LockedRooms","name":"Louisville Gun Store Armory","x":-4,"z":211,"desc":"4x GS Lockers, 5x Ammo Crates, 4x Weapon Crates, 2x Army Crates"},
  {"id":"GunStore_mx185aoh","type":"GunStore","name":"Louisville Gun Store","x":-5,"z":221,"desc":"8x GS Shelves, 3x GS Lockers, 4x GS Display Cabinets"},

  {"id":"GreenCrate_mx5a9lrp","type":"GreenCrate","name":"Overrun Checkpoint Army Crates","x":232,"z":428,"desc":"2x, On either ends near the police cars."},
  {"id":"MedicalSupply_mx5adqwe","type":"MedicalSupply","name":"Lab Medical Supplys","x":-446,"z":684,"desc":"6x, 2x Cabinets, 4x New Lab Refrigerators"},
  {"id":"GreenCrate_mx5aegpl","type":"GreenCrate","name":"Lab Army Crates","x":-492,"z":689,"desc":"2x, Inside the Main Lab building"},
  {"id":"TanCrate_mx5aeqda","type":"TanCrate","name":"Lab Weapon Crate","x":-471,"z":676,"desc":"1x, Inside the Main Lab building"},
];
