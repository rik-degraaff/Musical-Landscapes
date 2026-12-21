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
};

export function sceneEnvironment(scene) {
  return Object.keys(ENVIRONMENTS).find(id=>ENVIRONMENTS[id].scenes.includes(scene));
}
