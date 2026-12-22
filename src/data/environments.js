const object = (sound, label) => ({sound, label, className:sound});

export const JUNGLE_SCENES = {
  'jungle-clearing': {
    name:'Morning Clearing', root:'D', phase:.19,
    residents:[object('macaw','Parrot'), object('elephant','Elephant')],
    visitors:[{...object('toucan','Toucan'),slot:0}, {...object('morpho','Butterfly'),slot:1}],
  },
  'jungle-river': {
    name:'River Bend', root:'G', phase:.50,
    residents:[object('crocodile','Crocodile'), object('hippo','Hippo')],
    visitors:[{...object('iguana','Lizard'),slot:0}, {...object('capybara','Capybara'),slot:1}],
  },
  'jungle-waterfall': {
    name:'Waterfall', root:'F', phase:.77,
    residents:[object('riverTurtle','Turtle'), object('waterwheel','Waterwheel')],
    visitors:[{...object('dragonfly','Dragonfly'),slot:0}, {...object('treeFrog','Tree frog'),slot:1}],
  },
  'jungle-canopy': {
    name:'Canopy Sunset', root:'Em', phase:.875,
    residents:[object('monkey','Monkey'), object('vineSwing','Vine swing')],
    visitors:[{...object('sloth','Sloth'),slot:0}, {...object('gorilla','Gorilla'),slot:1}],
  },
  'jungle-night': {
    name:'Night Pool', root:'Bm', phase:1.45,
    residents:[object('jungleOwl','Owl'), object('tiger','Tiger')],
    visitors:[{...object('fruitBat','Fruit bat'),slot:0}, {...object('firefly','Firefly'),slot:1}],
  },
  'jungle-moonlit': {
    name:'Moonlit Stream', root:'Dm', phase:1.73,
    residents:[object('chameleon','Chameleon'), object('bambooChimes','Bamboo wind chimes')],
    visitors:[{...object('leopard','Leopard'),slot:1}, {...object('snake','Snake'),slot:0}],
  },
  'jungle-dawn': {
    name:'Misty Dawn', root:'Bb', phase:.085,
    residents:[object('cockatoo','Cockatoo'), object('orangutan','Orangutan')],
    visitors:[{...object('hummingbird','Hummingbird'),slot:1}, {...object('peacock','Peacock'),slot:0}],
  },
};

export const ARCTIC_SCENES = {
  'arctic-morning': {
    name:'Snowy Morning', root:'G', phase:.18,
    residents:[object('polarBear','Polar bear'), object('sled','Sled')],
    visitors:[{...object('arcticHare','Arctic hare'),slot:0}, {...object('husky','Husky'),slot:1}],
  },
  'arctic-coast': {
    name:'Frozen Coast', root:'D', phase:.48,
    residents:[object('seal','Seal'), object('walrus','Walrus')],
    visitors:[{...object('puffin','Puffin'),slot:0}, {...object('snowGoose','Snow goose'),slot:1}],
  },
  'arctic-valley': {
    name:'Winter Valley', root:'C', phase:.73,
    residents:[object('reindeer','Reindeer'), object('snowman','Snowman')],
    visitors:[{...object('muskOx','Musk ox'),slot:0}, {...object('moose','Moose'),slot:1}],
  },
  'arctic-waterfall': {
    name:'Frozen Waterfall', root:'Em', phase:.92,
    residents:[object('arcticFox','Arctic fox'), object('icicles','Icicles')],
    visitors:[{...object('arcticWolf','Wolf'),slot:0}, {...object('snowballs','Snowballs'),slot:1}],
  },
  'arctic-twilight': {
    name:'Twilight Hollow', root:'Bm', phase:1.22,
    residents:[object('snowyOwl','Snowy owl'), object('lantern','Lantern')],
    visitors:[{...object('raven','Raven'),slot:0}, {...object('windsock','Windsock'),slot:1}],
  },
  'arctic-aurora': {
    name:'Aurora Bay', root:'Am', phase:1.65,
    residents:[object('narwhal','Narwhal'), object('iceChimes','Ice chimes')],
    visitors:[{...object('beluga','Beluga whale'),slot:0}, {...object('iceberg','Iceberg'),slot:1}],
  },
  'arctic-dawn': {
    name:'Glacier Dawn', root:'F', phase:.065,
    residents:[object('orca','Orca'), object('snowmobile','Snowmobile')],
    visitors:[{...object('seagull','Seagull'),slot:0}, {...object('snowShelter','Snow shelter'),slot:1}],
  },
};

export const HOME_ENVIRONMENT = 'farm';
export const ENVIRONMENTS = {
  farm:{
    name:'Farm', defaultGenre:'folk', genres:['folk','jazz','rock'],
    scenes:['farm','garden','pond','dusk','night','late-night','dawn'],
  },
  jungle:{
    name:'Jungle', defaultGenre:'samba', genres:['samba','folk','jazz','rock'],
    scenes:Object.keys(JUNGLE_SCENES),
  },
  arctic:{
    name:'Arctic', defaultGenre:'classical', genres:['classical','folk','jazz','rock'],
    scenes:Object.keys(ARCTIC_SCENES),
  },
};

export function sceneEnvironment(scene) {
  return Object.keys(ENVIRONMENTS).find(id=>ENVIRONMENTS[id].scenes.includes(scene));
}
