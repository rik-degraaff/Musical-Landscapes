// Each discovery is [scene, artwork, name, what a tap does]. Artwork lives in
// src/scenes/EventArt.jsx; EVENT_TOYS pairs it with a sound and any sky show.
export const EVENTS = {
  christmas: ['Christmas', 'Christians celebrate the birth of Jesus. Many families decorate trees and exchange gifts.',
    ['farm','present','Wrapped present','The lid lifts and a teddy bear pops up'],
    ['dawn','tree','Christmas tree','The lights switch on one by one'],
    ['jungle-canopy','lights','Christmas lights','Colored bulbs chase along the string'],
    ['arctic-dawn','star','Christmas star','The star shines and scatters sparkles'],
    ['arctic-valley','sleighBells','Sleigh bells','The bells swing and jingle']],
  halloween: ['Halloween','Many children dress up, carve pumpkins and go trick-or-treating with their families.',
    ['garden','pumpkin','Jack-o’-lantern','It glows and pulls a new face each time'],
    ['night','candy','Candy bucket','Sweets leap out of the bucket'],
    ['jungle-night','ghost','Friendly ghost','The ghost swoops and says boo'],
    ['arctic-twilight','witchHat','Witch’s hat','The hat hops up to show a hidden bat']],
  easter: ['Easter','Christians celebrate the resurrection of Jesus. Egg hunts and decorated eggs are spring traditions in many communities.',
    ['garden','basket','Easter basket','A bunny peeks out among the eggs'],
    ['jungle-clearing','egg','Painted egg','The egg wobbles, cracks and hatches a chick'],
    ['arctic-morning','snowBunny','Snow bunny','The bunny wiggles its ears and hops']],
  newYear: ['New Year’s Eve','Families gather to say goodbye to the old year and share wishes for the next one. Many places light up the night with fireworks.',
    ['farm','popper','Party popper','Confetti and streamers burst out'],
    ['dusk','fountain','Firework fountain','A fountain of sparks in a new color each time'],
    ['night','rockets','Firework rockets','A rocket climbs and bursts in a new shape each time'],
    ['late-night','wheel','Catherine wheel','The wheel spins and throws off a ring of sparks'],
    ['jungle-night','candles','Roman candles','Glowing balls shoot into the sky one after another'],
    ['jungle-moonlit','skyLantern','Wishing lantern','A paper lantern floats up into the night'],
    ['arctic-twilight','fireworkBox','Firework box','A fan of small fireworks fills the sky'],
    ['arctic-aurora','rockets','Firework rockets','A rocket bursts beside the northern lights'],
    ['arctic-morning','snowGlobe','Snow globe','Snow swirls around the tiny farm']],
  lunar: ['Lunar New Year','Many East and Southeast Asian families welcome a new year with reunions and special foods. Red lanterns are a Chinese tradition.',
    ['farm','redEnvelope','Red envelope','The envelope opens and gold coins fly out'],
    ['dusk','firecrackers','Firecrackers','The red string pops from bottom to top'],
    ['jungle-canopy','redLantern','Red lantern','The lantern glows and its tassel swings'],
    ['arctic-coast','drum','Festival drum','The sticks play a rolling beat']],
  diwali: ['Diwali','This festival of lights celebrates light overcoming darkness. Families may light small oil lamps called diyas.',
    ['farm','garland','Marigold garland','The garland sways and drops petals'],
    ['night','fountain','Sparkler fountain','A fountain of sparks in a new color each time'],
    ['jungle-waterfall','rangoli','Flower rangoli','The pattern blooms from the middle outward'],
    ['jungle-moonlit','diyas','Diyas','The lamps light one after another'],
    ['arctic-twilight','starLantern','Star lantern','The lantern turns and shines']],
  hanukkah: ['Hanukkah','Jewish families commemorate the rededication of the Temple in Jerusalem by lighting candles over eight nights. A dreidel is a spinning top used in a holiday game.',
    ['garden','doughnut','Jam doughnuts','Sugar snows down on the doughnuts'],
    ['night','menorah','Hanukkah menorah','The helper candle lights the other eight'],
    ['jungle-clearing','gelt','Chocolate gelt','The gold coins jump and flip'],
    ['arctic-coast','dreidel','Dreidel','The dreidel spins and lands on a new letter']],
  eid: ['Eid al-Fitr','Muslims mark the end of Ramadan, a month of fasting, with prayer, charity and shared meals. Sweets vary by family and region.',
    ['garden','sweets','Eid sweets tin','The lid lifts to share the biscuits'],
    ['night','fanous','Eid lantern','Colored light shines through the glass'],
    ['jungle-river','crescent','Crescent decoration','The moon and stars swing and sparkle'],
    ['arctic-morning','eidGift','Eid gift','The gift opens and stars float out']],
  holi: ['Holi','This Hindu festival welcomes spring. Many people celebrate by tossing colored powder and splashing water.',
    ['pond','squirter','Water squirter','A rainbow of colored water sprays out'],
    ['jungle-clearing','powder','Color powder','Clouds of color puff into the air'],
    ['arctic-valley','colorSnowball','Colorful snowball','The snowball bursts into color']],
  moon: ['Mid-Autumn Festival','Families gather to admire the full moon. Sharing round mooncakes is a Chinese tradition celebrating togetherness.',
    ['night','rabbitLantern','Rabbit lantern','The rabbit glows and rolls on its wheels'],
    ['jungle-night','mooncake','Mooncake','The cake parts to show a golden moon'],
    ['arctic-aurora','moonRabbit','Moon rabbit','The rabbit pounds rice cakes']],
  muertos: ['Día de los Muertos','On November 1 and 2, Mexican families remember loved ones who have died. Marigolds, photos and cut paper often decorate family altars.',
    ['garden','papel','Papel picado','The cut-paper flags ripple in the breeze'],
    ['jungle-river','marigolds','Marigolds','The flowers open and share their petals'],
    ['arctic-coast','memoryCandle','Memory candle','The flame glows and butterflies visit']],
  valentine: ['Valentine’s Day','People share cards and small gifts to show love and friendship.',
    ['farm','card','Valentine card','The envelope opens and a heart rises'],
    ['jungle-waterfall','heartBalloon','Heart balloon','The balloon bobs up on its ribbon'],
    ['arctic-morning','snowHeart','Snow heart','The heart beats and little hearts drift up']],
};

export const EVENT_TOYS = {
  present:{sound:'eventUnwrap'}, tree:{sound:'eventSparkle'}, lights:{sound:'eventSparkle'}, star:{sound:'eventSparkle'}, sleighBells:{sound:'eventSleighBells'},
  pumpkin:{sound:'eventSpooky'}, candy:{sound:'eventUnwrap'}, ghost:{sound:'eventGhost'}, witchHat:{sound:'eventMagic'},
  basket:{sound:'eventPeep'}, egg:{sound:'eventPeep'}, snowBunny:{sound:'eventPeep'},
  popper:{sound:'partyPopper'}, fountain:{sound:'fireworkFountain',sky:'fountain',launch:[80,20]}, wheel:{sound:'fireworkWheel',sky:'wheel',launch:[80,60]}, snowGlobe:{sound:'eventSparkle'},
  rockets:{sound:'fireworkRocket',sky:'rocket',launch:[[34,40],[80,30],[126,40]]}, candles:{sound:'fireworkCandle',sky:'candles',launch:[80,48]},
  fireworkBox:{sound:'fireworkBox',sky:'box',launch:[80,72]}, skyLantern:{sound:'eventFlame',sky:'lantern',launch:[80,72]},
  redEnvelope:{sound:'eventJingle'}, firecrackers:{sound:'eventFirecrackers'}, redLantern:{sound:'eventSparkle'}, drum:{sound:'eventDrum'},
  garland:{sound:'eventGarland'}, rangoli:{sound:'eventSparkle'}, diyas:{sound:'eventFlame'}, starLantern:{sound:'eventSparkle'},
  doughnut:{sound:'eventSugar'}, menorah:{sound:'eventFlame'}, gelt:{sound:'eventJingle'}, dreidel:{sound:'eventSpin'},
  sweets:{sound:'eventUnwrap'}, fanous:{sound:'eventFlame'}, crescent:{sound:'eventSparkle'}, eidGift:{sound:'eventUnwrap'},
  squirter:{sound:'eventSquirt'}, powder:{sound:'eventPowder'}, colorSnowball:{sound:'eventSpray'},
  rabbitLantern:{sound:'eventSparkle'}, mooncake:{sound:'eventUnwrap'}, moonRabbit:{sound:'eventDrum'},
  papel:{sound:'eventPaper'}, marigolds:{sound:'eventBloom'}, memoryCandle:{sound:'eventFlame'},
  card:{sound:'eventUnwrap'}, heartBalloon:{sound:'eventSparkle'}, snowHeart:{sound:'eventSparkle'},
};

const day = 86400000;
const fixed={214:'valentine',1031:'halloween',1101:'muertos',1225:'christmas',1231:'newYear'};
const calendars = ['chinese','hebrew','islamic-umalqura'].map(calendar =>
  new Intl.DateTimeFormat('en-US',{calendar,timeZone:'UTC',month:'numeric',day:'numeric'}));

// Gregorian month/day for Holi and Diwali. Renew from the Indian festival calendar.
const festivals = {
  2025:[314,1020], 2026:[304,1108], 2027:[322,1029], 2028:[312,1017],
  2029:[301,1105], 2030:[320,1026], 2031:[310,1114], 2032:[327,1102],
  2033:[316,1022], 2034:[305,1110], 2035:[324,1030], 2036:[313,1019],
};

function easter(year) {
  const century = Math.floor(year/100);
  const golden = year%19;
  const moon = (19*golden+century-Math.floor(century/4)-Math.floor((century-Math.floor((century+8)/25)+1)/3)+15)%30;
  const shift = (32+2*(century%4)+2*Math.floor(year%100/4)-moon-year%4)%7;
  return Date.UTC(year,2,22+moon+shift-7*Math.floor((golden+11*moon+22*shift)/451));
}

export function activeEvents(now = new Date()) {
  const today = Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
  const result = [];
  function add(id,date,length=1) {
    if(today < date-3*day || today > date+(length+2)*day)return;
    const [name,about,...objects] = EVENTS[id];
    result.push({id,name,about,objects:objects.map(([scene,type,label,does])=>({scene,type,label,does})),start:new Date(date-3*day),end:new Date(date+(length+2)*day)});
  }
  for(let offset=-10;offset<=3;offset++){
    const date=today+offset*day;
    const stamp=new Date(date);
    const year=stamp.getUTCFullYear();
    const md=(stamp.getUTCMonth()+1)*100+stamp.getUTCDate();
    if(fixed[md])add(fixed[md],date,md===1101?2:1);
    if(date===easter(year))add('easter',date);
    if(festivals[year]?.[0]===md)add('holi',date);
    if(festivals[year]?.[1]===md)add('diwali',date);
    const [chinese,hebrew,islamic]=calendars.map(format=>format.format(date));
    if(chinese==='1/1')add('lunar',date);
    if(chinese==='8/15')add('moon',date);
    if(hebrew==='25 Kislev')add('hanukkah',date,8);
    if(islamic==='10/1')add('eid',date);
  }
  return result;
}

/** The sounds needed by today's discoveries, so other days load nothing extra. */
export function eventSounds(events = activeEvents()) {
  return [...new Set(events.flatMap(event=>event.objects.map(({type})=>EVENT_TOYS[type].sound)))];
}
