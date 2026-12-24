const events = {
  christmas: ['Christmas', 'Christians celebrate the birth of Jesus. Many families decorate trees and exchange gifts.',
    ['arctic-dawn','Christmas star','⭐','🎄'], ['farm','Wrapped present','🎁','🧸'], ['jungle-canopy','Christmas lights','🌲','🎄'], ['arctic-valley','Sleigh bells','🔔','🦌']],
  halloween: ['Halloween','Many children dress up, carve pumpkins and go trick-or-treating with their families.',
    ['night','Halloween candy','🍬','🍭'], ['garden','Jack-o’-lantern','🎃','😜'], ['jungle-night','Ghost costume','👻','🐵'], ['arctic-twilight','Witch’s hat','🎩','✨']],
  easter: ['Easter','Christians celebrate the resurrection of Jesus. Egg hunts and decorated eggs are spring traditions in many communities.',
    ['garden','Easter basket','🧺','🐣'], ['jungle-clearing','Painted egg','🥚','🐰'], ['arctic-morning','Bunny snow mound','⛄','🐇']],
  newYear: ['New Year’s Eve','Families gather to say goodbye to the old year and share wishes for the next one.',
    ['dusk','Party popper','🎉','🎊'], ['jungle-moonlit','Wishing lantern','🏮','🌟'], ['arctic-aurora','Snow globe','🔮','❄️']],
  lunar: ['Lunar New Year','Many East and Southeast Asian families welcome a new year with reunions and special foods. Red lanterns are a Chinese tradition.',
    ['farm','Red envelope','🧧','🪙'], ['jungle-canopy','Red lantern','🏮','✨'], ['arctic-coast','Festival drum','🥁','✨']],
  diwali: ['Diwali','This festival of lights celebrates light overcoming darkness. Families may light small oil lamps called diyas.',
    ['jungle-waterfall','Flower rangoli','🌸','🏵️'], ['farm','Flower garland','🌼','🌸'], ['jungle-moonlit','Diyas','🪔','✨'], ['arctic-twilight','Festival lamp','🪔','🌟']],
  hanukkah: ['Hanukkah','Jewish families commemorate the rededication of the Temple in Jerusalem by lighting candles over eight nights. A dreidel is a spinning top used in a holiday game.',
    ['farm','Jam doughnut','🍩','🍓'], ['jungle-clearing','Chocolate gelt','🪙','🍫'], ['arctic-twilight','Dreidel','dreidel','dreidel']],
  eid: ['Eid al-Fitr','Muslims mark the end of Ramadan, a month of fasting, with prayer, charity and shared meals. Sweets vary by family and region.',
    ['garden','Eid sweets tin','🎁','🍪'], ['jungle-river','Crescent decoration','🌙','⭐'], ['arctic-morning','Eid gift','🎁','💝']],
  holi: ['Holi','This Hindu festival welcomes spring. Many people celebrate by tossing colored powder and splashing water.',
    ['pond','Water squirter','💦','🌈'], ['jungle-clearing','Color powder','🥣','🌈'], ['arctic-valley','Colorful snowball','⚪','🟣']],
  moon: ['Mid-Autumn Festival','Families gather to admire the full moon. Sharing round mooncakes is a Chinese tradition celebrating togetherness.',
    ['night','Rabbit lantern','🏮','🐇'], ['jungle-night','Mooncake','🥮','🌕'], ['arctic-aurora','Moon rabbit','🐇','🌝']],
  muertos: ['Día de los Muertos','On November 1 and 2, Mexican families remember loved ones who have died. Marigolds, photos and cut paper often decorate family altars.',
    ['garden','Papel picado','paper','paper'], ['jungle-river','Marigolds','🌼','🏵️'], ['arctic-coast','Memory candle','🕯️','✨']],
  valentine: ['Valentine’s Day','People share cards and small gifts to show love and friendship.',
    ['farm','Valentine card','💌','💕'], ['jungle-waterfall','Heart balloon','🎈','💗'], ['arctic-morning','Heart snow stamp','💟','💞']],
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
    const [name,about,...objects] = events[id];
    result.push({name,about,objects,start:new Date(date-3*day),end:new Date(date+(length+2)*day)});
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
