// One page per object where a child can read more. Only sites made for children belong here,
// and every page was opened and checked against its object on 1 January 2027.
const SITES = {
  zoo:{name:'San Diego Zoo Wildlife Explorers',url:'https://sdzwildlifeexplorers.org/animals/'},
  natgeo:{name:'National Geographic Kids',url:'https://www.natgeokids.com/uk/',end:'/'},
  nasa:{name:'NASA Space Place',url:'https://spaceplace.nasa.gov/',end:'/en/'},
  kiddle:{name:'Kiddle',url:'https://kids.kiddle.co/'},
};
const zoo=page=>['zoo',page], natgeo=page=>['natgeo',page], kiddle=page=>['kiddle',page];

const animals='discover/animals/general-animals/', birds='discover/animals/birds/';
const halloween=natgeo('discover/history/general-history/halloween-facts');
const diwali=natgeo('discover/geography/general-geography/facts-about-diwali');
const fireworks=kiddle('Fireworks_display'), lunarNewYear=kiddle('Chinese_New_Year');
const eid=kiddle('Eid_al-Fitr'), holi=kiddle('Holi'), dayOfTheDead=kiddle('Day_of_the_Dead'), valentine=kiddle("Valentine's_Day");

/** Keyed by the object's sound. */
export const SCENERY_LINKS = {
  bikeBell:kiddle('Bicycle'),
  moo:kiddle('Cattle'), tractor:kiddle('Tractor'), sheep:kiddle('Domestic_sheep'), horse:kiddle('Horse'),
  water:kiddle('Tap_(valve)'), bird:natgeo(birds+'garden-birds'), bee:kiddle('Bumblebee'), woodpecker:kiddle('Woodpecker'),
  frog:natgeo('discover/science/nature/frog-life-cycle'), windmill:kiddle('Windmill'), duck:kiddle('Duck'), otter:kiddle('Otter'),
  cricket:kiddle('Cricket_(insect)'), airplane:kiddle('Airplane'), cicada:kiddle('Cicada'), balloon:kiddle('Hot_air_balloon'),
  bell:kiddle('Bell'), owl:natgeo(birds+'owl-facts'), fox:kiddle('Red_fox'), badger:kiddle('European_badger'),
  bat:natgeo(animals+'bat-facts'), hedgehog:natgeo(animals+'hedgehog-facts'), moth:kiddle('American_moon_moth'), shootingStar:['nasa','meteor-shower'],
  rooster:kiddle('Chicken'), chimes:natgeo('home-is-good/how-to-make-a-wind-chime'), dove:kiddle('Dove'), deer:kiddle('Deer'),

  macaw:kiddle('Macaw'), elephant:natgeo(animals+'elephant-facts'), toucan:zoo('toucan'), morpho:kiddle('Morpho'),
  crocodile:kiddle('Crocodile'), hippo:zoo('river-hippo'), iguana:zoo('iguanas'), capybara:zoo('capybara'),
  riverTurtle:zoo('turtles-and-tortoises'), waterwheel:kiddle('Water_wheel'), dragonfly:kiddle('Dragonfly'), treeFrog:kiddle('Tree_frog'),
  monkey:zoo('monkeys'), vineSwing:kiddle('Liana'), sloth:zoo('two-toed-sloth'), gorilla:zoo('western-lowland-gorilla'),
  jungleOwl:natgeo(birds+'owl-facts'), tiger:zoo('tiger'), fruitBat:zoo('rodrigues-fruit-bat'), firefly:kiddle('Firefly'),
  chameleon:zoo('jacksons-chameleon'), bambooChimes:zoo('bamboo'), leopard:natgeo(animals+'leopard-facts'), snake:zoo('snake'),
  cockatoo:kiddle('Cockatoo'), orangutan:zoo('orangutan'), hummingbird:zoo('annas-hummingbird'), peacock:zoo('peafowl'),

  polarBear:zoo('polar-bear'), sled:kiddle('Sled'), arcticHare:kiddle('Arctic_hare'), husky:kiddle('Siberian_Husky'),
  seal:kiddle('Harp_seal'), walrus:natgeo(animals+'walrus-facts'), puffin:natgeo(birds+'puffin-facts'), snowGoose:kiddle('Snow_goose'),
  reindeer:zoo('reindeer'), snowman:kiddle('Snowman'), muskOx:kiddle('Muskox'), moose:kiddle('Moose'),
  arcticFox:zoo('arctic-fox'), icicles:kiddle('Icicle'), arcticWolf:kiddle('Arctic_wolf'), snowballs:kiddle('Snowball'),
  snowyOwl:kiddle('Snowy_owl'), lantern:kiddle('Lantern'), raven:kiddle('Common_raven'), windsock:kiddle('Windsock'),
  narwhal:kiddle('Narwhal'), iceChimes:kiddle('Ice'), beluga:kiddle('Beluga_whale'), iceberg:kiddle('Iceberg'),
  orca:natgeo('discover/animals/sea-life/killer-whale-facts'), snowmobile:kiddle('Snowmobile'), seagull:kiddle('Gull'), snowShelter:kiddle('Igloo'),
};

/** Keyed by the holiday find's artwork. Without a page of its own, a find links to its holiday. */
export const EVENT_LINKS = {
  present:kiddle('Gift'), tree:kiddle('Christmas_tree'), lights:kiddle('Christmas_lights'), star:kiddle('Star_of_Bethlehem'), sleighBells:kiddle('Jingle_bell'),
  pumpkin:kiddle("Jack-o'-lantern"), candy:kiddle('Trick-or-treating'), ghost:halloween, witchHat:halloween,
  basket:kiddle('Easter_Bunny'), egg:kiddle('Easter_egg'), snowBunny:natgeo(animals+'10-hopping-fun-rabbit-facts'),
  popper:kiddle('Confetti'), fountain:fireworks, wheel:fireworks, rockets:fireworks, candles:fireworks, fireworkBox:fireworks,
  snowGlobe:kiddle('Snow_globe'), skyLantern:kiddle('Loy_Krathong#Yi_Peng_Festival'),
  redEnvelope:lunarNewYear, firecrackers:lunarNewYear, redLantern:kiddle('Chinese_New_Year#Icons_and_Ornaments'), drum:kiddle('Drum'),
  garland:kiddle('Garland'), rangoli:diwali, diyas:diwali, starLantern:diwali,
  doughnut:kiddle('Sufganiyah'), menorah:kiddle('Hanukkah_menorah'), gelt:kiddle('Hanukkah_gelt'), dreidel:kiddle('Dreidel'),
  sweets:eid, fanous:eid, crescent:eid, eidGift:eid,
  squirter:holi, powder:holi, colorSnowball:holi,
  rabbitLantern:kiddle('Mid-Autumn_Festival'), mooncake:kiddle('Mooncake'), moonRabbit:kiddle('Moon_rabbit'),
  papel:dayOfTheDead, marigolds:kiddle('Marigold'), memoryCandle:dayOfTheDead,
  card:valentine, heartBalloon:kiddle('Toy_balloon'), snowHeart:valentine,
};

export function learnLink([site,page]) {
  const {name,url,end=''}=SITES[site];
  return {site:name,url:url+page+end};
}
