'use strict';
// Fifty original short notes checked against the primary sources below.
const STAGE_STORIES=[
  {
    "praise": "BRAVO, MESTNI RAZISKOVALEC!",
    "message": "Stara Ljubljana je za teboj. Pogumno si začel pot proti gradu!",
    "stories": [
      {
        "id": "three-rivers",
        "title": "Tri reke v enem vodnjaku",
        "text": "Robbov vodnjak je Francesco Robba dokončal leta 1751. Tri postave z vrči tradicionalno predstavljajo Savo, Krko in Ljubljanico. Zato mu pravimo tudi Vodnjak treh kranjskih rek. V majhnem mestnem prizoru se skriva cela pokrajina!",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/robba-fountain-the-fountain-of-three-carniolan-rivers"
          }
        ],
        "en": {
          "title": "Three rivers in one fountain",
          "text": "Francesco Robba completed the Robba Fountain in 1751. Its three figures with water jugs traditionally represent the Sava, Krka and Ljubljanica rivers. That is why it is also called the Fountain of Three Carniolan Rivers. A whole landscape is hidden in one small city scene!"
        }
      },
      {
        "id": "fountain-double",
        "title": "Vodnjak ima svojega dvojnika",
        "text": "Na Mestnem trgu od leta 2006 stoji kopija Robbovega vodnjaka. Restavrirani izvirnik je od leta 2008 na ogled v Narodni galeriji. Tako lahko znamenitost občudujemo na trgu, občutljivi izvirnik pa je bolje zaščiten.",
        "sources": [
          {
            "label": "Narodna galerija",
            "url": "https://www.ng-slo.si/si/qr/robba-vod"
          }
        ],
        "en": {
          "title": "The fountain has a double",
          "text": "A copy of the Robba Fountain has stood in Town Square since 2006. The restored original has been on display in the National Gallery since 2008. We can still admire the landmark in the square while its delicate original is better protected."
        }
      },
      {
        "id": "pink-church",
        "title": "Rožnata cerkev s starejšo zgodbo",
        "text": "Frančiškansko cerkev na Prešernovem trgu so gradili med letoma 1646 in 1660. Njeno pročelje je bilo dokončano okoli leta 1700. Prepoznavna mestna podoba torej ni nastala naenkrat, ampak je rasla in se spreminjala skozi čas.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/franciscan-church"
          }
        ],
        "en": {
          "title": "A pink church with an older story",
          "text": "The Franciscan Church on Prešeren Square was built between 1646 and 1660. Its façade was completed around 1700. This familiar city landmark did not appear all at once: it grew and changed over time."
        }
      },
      {
        "id": "four-dragons",
        "title": "Štirje zmaji na straži",
        "text": "Zmajski most krasijo štirje veliki zmaji. Most so zgradili med letoma 1900 in 1901, okrasne elemente pa je zasnoval arhitekt Jurij Zaninović. Zmaj v našem ozadju ima torej v resnični Ljubljani še tri velike mostne družabnike!",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/dragon-bridge"
          }
        ],
        "en": {
          "title": "Four dragons standing guard",
          "text": "Four large dragons adorn the Dragon Bridge. It was built between 1900 and 1901, and its decorative elements were designed by architect Jurij Zaninović. The dragon in our background therefore has three other large companions on the real bridge in Ljubljana!"
        }
      },
      {
        "id": "concrete-bridge",
        "title": "Most, ki skriva inženirski podvig",
        "text": "Zmajski most ni zanimiv samo zaradi kipov: bil je prva armiranobetonska konstrukcija v Ljubljani. Nadomestil je leseni Mesarski most iz leta 1819. Za videzom starega mestnega simbola se tako skriva pomembna tehnična novost njegovega časa.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/dragon-bridge"
          }
        ],
        "en": {
          "title": "A bridge hiding an engineering feat",
          "text": "The Dragon Bridge is remarkable for more than its statues: it was Ljubljana’s first reinforced-concrete structure. It replaced the wooden Butchers’ Bridge, which dated from 1819. Behind this familiar city symbol lies an important technical innovation of its time."
        }
      }
    ]
  },
  {
    "praise": "ODLIČNO, GOZDNI PUSTOLOVEC!",
    "message": "Uspešno si se prebil skozi Grajski gozd. Tvoja vztrajnost te vodi vedno višje!",
    "stories": [
      {
        "id": "wall-avenue",
        "title": "Drevesa po sledeh obzidja",
        "text": "Kostanjev drevored med gradom in Šancami sledi trasi nekdanjega mestnega obrambnega obzidja. Kjer se danes sprehajamo pod krošnjami, je nekoč potekala obrambna povezava. Pot skozi zelenje je hkrati tudi pot po zgodovini Ljubljane.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://www.ljubljanskigrad.si/sl/zakaj-na-grad/grajski-gric/"
          }
        ],
        "en": {
          "title": "Trees tracing the old walls",
          "text": "The chestnut avenue between the castle and Šance follows the route of the former city defensive walls. Where we now stroll beneath the canopy, there was once a defensive link. A walk through the greenery is also a walk through Ljubljana’s history."
        }
      },
      {
        "id": "gardener-hejnic",
        "title": "Vrtnar, ki je pustil zeleno sled",
        "text": "Grajski drevored divjih kostanjev je leta 1905 zasadil mestni vrtnar Vaclav Hejnic, ki je bil češkega rodu. Njegovo ime ni tako opazno kot ime gradu, a tudi vrtnarji so pomembno oblikovali podobo mesta.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://www.ljubljanskigrad.si/sl/zakaj-na-grad/grajski-gric/"
          }
        ],
        "en": {
          "title": "The gardener who left a green legacy",
          "text": "The horse-chestnut avenue was planted in 1905 by city gardener Vaclav Hejnic, who was of Czech origin. His name is less noticeable than the castle’s, but gardeners also played an important part in shaping the city."
        }
      },
      {
        "id": "orel-name",
        "title": "Orlov vrh ni poimenovan po ptici",
        "text": "Orlov vrh je dobil ime po dr. Jožetu Orlu, ljubljanskem podžupanu in posestniku iz 19. stoletja. Tudi na grajskem griču je imel zemljo. Za imenom, ki zveni kot ptičja zgodba, se skriva človek iz mestne preteklosti.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://www.ljubljanskigrad.si/sl/zakaj-na-grad/grajski-gric/"
          }
        ],
        "en": {
          "title": "Orel Peak is not named after a bird",
          "text": "Orel Peak was named after Dr Jože Orel, a 19th-century deputy mayor of Ljubljana and a landowner. He also owned land on Castle Hill. Orel means eagle in Slovenian, but here the name recalls a person from the city’s past."
        }
      },
      {
        "id": "regali-grove",
        "title": "Majhna kapelica med drevesi",
        "text": "V Regalijevem gaju na grajskem griču stoji Marijina kapelica, postavljena leta 1916. Gaj je poimenovan po ljubljanskem obrtniku Jožefu Regaliju. Med drevesi se tako prepletata narava in spomin na ljudi, ki so živeli v mestu.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://www.ljubljanskigrad.si/sl/zakaj-na-grad/grajski-gric/"
          }
        ],
        "en": {
          "title": "A little chapel among the trees",
          "text": "A chapel dedicated to Mary, built in 1916, stands in Regali Grove on Castle Hill. The grove is named after Ljubljana craftsman Jožef Regali. Among the trees, nature and the memory of people who lived in the city come together."
        }
      },
      {
        "id": "urban-forest",
        "title": "Gozd sredi mestne zgodbe",
        "text": "Večji del grajskega griča pokriva urejen gozd, prepreden s sprehajalnimi potmi. Na vrhu se odpirajo razgledi na mesto z različnih strani. Iz starega mestnega jedra lahko zato hitro preideš v povsem drugačno, zeleno okolje.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/sl/poi/grajski-gric-in-sance"
          }
        ],
        "en": {
          "title": "A forest in the city’s story",
          "text": "Most of Castle Hill is covered by a managed forest criss-crossed with walking paths. At the top, viewpoints reveal the city from different sides. From the Old Town, you can quickly step into a very different, green setting."
        }
      }
    ]
  },
  {
    "praise": "POGUMNO, SKALNI PLEZALEC!",
    "message": "Premagal si strmo pobočje. Tudi zahtevna pot te ni ustavila!",
    "stories": [
      {
        "id": "fire-watch",
        "title": "Stolp, ki je pazil na mesto",
        "text": "Zidani Razgledni stolp so dokončali leta 1848. V njem je imel stanovanje požarni čuvaj, ki je s topovskimi streli opozarjal, da v mestu gori. Razgled nad Ljubljano je bil nekoč tudi pomembna varnostna naloga.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://www.ljubljanskigrad.si/sl/izberi-dozivetje/razgledni-stolp-in-stolp-piskacev/"
          }
        ],
        "en": {
          "title": "The tower that watched over the city",
          "text": "The masonry Viewing Tower was completed in 1848. It included a home for a fire lookout, who fired cannon shots to warn that a fire had broken out in the city. Looking out over Ljubljana was once an important safety duty."
        }
      },
      {
        "id": "town-musicians",
        "title": "Ko je stolp vsak dan zaigral",
        "text": "Na nekdanjem Stolpu piskačev so mestni godci v 16. in 17. stoletju dopoldne ob enajstih igrali s tremi pozavnami in kornetom. Bili so tudi požarni čuvaji. Nad mestom sta se tako srečala glasba in skrb za varnost.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://www.ljubljanskigrad.si/sl/izberi-dozivetje/razgledni-stolp-in-stolp-piskacev/"
          }
        ],
        "en": {
          "title": "When the tower played every day",
          "text": "In the 16th and 17th centuries, town musicians played three trombones and a cornett on the former Pipers’ Tower at eleven in the morning. They were also fire lookouts. High above the city, music and public safety went hand in hand."
        }
      },
      {
        "id": "student-path",
        "title": "Od tržnice med krošnje",
        "text": "Študentovska pot vodi proti gradu z Vodnikovega trga ob ljubljanski tržnici. Med vzponom se odpirajo pogledi na hiše, ulice in tržni prostor starega mesta. Pot navzgor tako postopoma pokaže Ljubljano iz čisto drugega zornega kota.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://ljubljanskigrad.si/en/plan-your-visit/how-to-get-to-the-castle-en-us/"
          }
        ],
        "en": {
          "title": "From the market into the treetops",
          "text": "Študentovska Path leads towards the castle from Vodnik Square beside Ljubljana’s market. As you climb, views open up over the Old Town’s houses, streets and market area. The uphill route gradually reveals Ljubljana from a completely different angle."
        }
      },
      {
        "id": "cat-path",
        "title": "Mačja steza brez mačje skrivnosti",
        "text": "Iz Starega trga lahko zaviješ v ozko Reber, kjer se stopnice vzpenjajo med hišami, nato pa nadaljuješ po Mačji stezi proti obzidju gradu. V Ljubljani imajo tudi kratke poti slikovita imena in svojo posebno podobo.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://ljubljanskigrad.si/en/plan-your-visit/how-to-get-to-the-castle-en-us/"
          }
        ],
        "en": {
          "title": "A cat-named path through the city",
          "text": "From the Old Town, you can turn into the narrow Reber alley, where steps climb between the houses, then follow Mačja steza — Cat’s Path — towards the castle walls. Even Ljubljana’s short routes have colourful names and a character of their own."
        }
      },
      {
        "id": "shady-path",
        "title": "Senčna pot do grajskih vrat",
        "text": "Do gradu vodi tudi pot z Gornjega trga po Ulici na grad ter naprej po Osojni poti ali Osojni stezi. Del vzpona poteka v senci dreves. Do istega cilja se lahko torej povzpneš po več različnih poteh.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://ljubljanskigrad.si/en/plan-your-visit/how-to-get-to-the-castle-en-us/"
          }
        ],
        "en": {
          "title": "A shady route to the castle gates",
          "text": "Another route to the castle leads from Gornji trg along Ulica na grad, then via Osojna pot or Osojna steza. Part of the climb passes beneath shady trees. There is more than one way to reach the same destination."
        }
      }
    ]
  },
  {
    "praise": "IZVRSTNO, RAZISKOVALEC ŠANC!",
    "message": "Kamnite terase so za teboj. Do grajskega dvorišča te loči le še zadnja stopnja!",
    "stories": [
      {
        "id": "plecnik-promenade",
        "title": "Ruševine so dobile novo življenje",
        "text": "Leta 1934 so se začela dela na Šancah po Plečnikovih načrtih. Arhitekt je ostanke utrdbe preoblikoval s potmi, stopnicami in razglednimi terasami. Obrambni prostor je tako dobil novo nalogo: postal je kraj za sprehode in doživljanje mesta.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://www.ljubljanskigrad.si/sl/novice/2017/maj/plecnik-nad-mestom/"
          }
        ],
        "en": {
          "title": "Ruins given a new life",
          "text": "Work on Šance based on Plečnik’s plans began in 1934. The architect reshaped the remains of the fortification with paths, steps and viewing terraces. A defensive space gained a new purpose: a place to stroll and experience the city."
        }
      },
      {
        "id": "padav-tower",
        "title": "Stražni stolp iz leta 1496",
        "text": "Na vzpetini pri gradu je že leta 1496 stal stolp Padav. Skupaj z mestno utrdbo na območju Šanc je sodeloval pri obrambi gradu. Današnje mirno sprehajališče je bilo nekoč del precej drugačne, stražarske pokrajine.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://www.ljubljanskigrad.si/sl/novice/2017/maj/plecnik-nad-mestom/"
          }
        ],
        "en": {
          "title": "A watchtower from 1496",
          "text": "Padav Tower already stood on the rise near the castle in 1496. Together with the city fortification at Šance, it helped defend the castle. Today’s peaceful promenade was once part of a very different landscape of watchtowers and defences."
        }
      },
      {
        "id": "defensive-connection",
        "title": "Obzidje med dvema utrdbama",
        "text": "V drugi polovici 16. stoletja je stolp Padav z gradom povezovalo obzidje. Njegova trasa je potekala ob današnjem drevoredu. Grad in Šance zato nista bila ločena svetova, ampak povezana dela obrambnega sistema.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://www.ljubljanskigrad.si/sl/novice/2017/maj/plecnik-nad-mestom/"
          }
        ],
        "en": {
          "title": "A wall between two fortifications",
          "text": "In the second half of the 16th century, a wall linked Padav Tower to the castle. It followed the line of today’s avenue. The castle and Šance were therefore connected parts of a defensive system rather than separate worlds."
        }
      },
      {
        "id": "levels-and-passages",
        "title": "Arhitektura, ki vabi na sprehod",
        "text": "Plečnik je na Šancah povezal različne višinske nivoje s preboji, stopnicami, klančinami in mostički. Namesto enega samega pogleda je ustvaril zaporedje različnih doživetij. Ko se premikaš po terasah, se spreminja tudi način, kako vidiš prostor.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://www.ljubljanskigrad.si/sl/novice/2017/maj/plecnik-nad-mestom/"
          }
        ],
        "en": {
          "title": "Architecture that invites a walk",
          "text": "At Šance, Plečnik connected different levels with openings, steps, ramps and small bridges. Instead of offering a single view, he created a sequence of changing experiences. As you move between the terraces, the way you see the space changes too."
        }
      },
      {
        "id": "unbuilt-acropolis",
        "title": "Grad, ki bi lahko bil drugačen",
        "text": "Plečnik je za Ljubljanski grad pripravil več načrtov, tudi neuresničeni projekt slovenske akropole. Njegove velike zamisli se niso vse uresničile. Šance pa so ohranjen primer, kako si je predstavljal preoblikovanje grajskega griča za ljudi.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://www.ljubljanskigrad.si/sl/sole-in-vrtci/pot-na-sance-in-arhitekt-joze-plecnik/"
          }
        ],
        "en": {
          "title": "The castle that might have been",
          "text": "Plečnik drew up several plans for Ljubljana Castle, including an unrealised project for a Slovenian acropolis. Not all his grand ideas were built. Šance remains an example of how he imagined reshaping Castle Hill for people."
        }
      }
    ]
  },
  {
    "praise": "ČESTITKE, ZMAJSKI JUNAK!",
    "message": "Prispel si na grajsko dvorišče in zaključil prvo poglavje. Zdaj te čaka raziskovanje Ljubljane!",
    "stories": [
      {
        "id": "hribar-purchase",
        "title": "Kako je grad postal mestni",
        "text": "Leta 1905 je župan Ivan Hribar v imenu Ljubljane grad odkupil od državnih oblasti za 60.200 kron. Potres leta 1895 ga je močno poškodoval. Odkup je utrdbo rešil pred nadaljnjim propadanjem in jo povezal s prihodnostjo mesta.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://www.ljubljanskigrad.si/sl/mediji/2020/maj/115-let-odkar-je-grad-v-mestni-lasti/"
          }
        ],
        "en": {
          "title": "How the castle became the city’s",
          "text": "In 1905, Mayor Ivan Hribar bought the castle from the state authorities on behalf of Ljubljana for 60,200 crowns. The earthquake of 1895 had badly damaged it. The purchase saved the fortress from further decay and tied it to the city’s future."
        }
      },
      {
        "id": "four-wells",
        "title": "Grajska skrivnost je tudi voda",
        "text": "Na gradu in ob njem so ohranjeni štirje vodnjaki oziroma vodni zbiralniki. Med njimi sta tudi zbiralnik na dvorišču in zbiralnik pred Palacijem. Za grajske prebivalce je bila zanesljiva voda prav tako pomembna kot varnost pred sovražniki.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://www.ljubljanskigrad.si/sl/novice/2016/marec/izdali-smo-brosuro-grajski-vodnjaki-/"
          }
        ],
        "en": {
          "title": "Water is a castle secret too",
          "text": "Four wells or water cisterns survive in and around the castle. They include a cistern in the courtyard and another in front of the Palatium. For the castle’s inhabitants, a reliable water supply was just as important as protection from enemies."
        }
      },
      {
        "id": "chapel-coats",
        "title": "Kapela z nenavadnimi poslikavami",
        "text": "Grajska kapela sv. Jurija spada med najstarejše zidane dele gradu. Leta 1747 so jo poslikali z grbi deželnih glavarjev. Takšna posvetna vsebina je v cerkvenem prostoru redka: v majhni kapeli se srečata verska in deželna zgodovina.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://www.ljubljanskigrad.si/sl/zakaj-na-grad/grajski-prostori/"
          }
        ],
        "en": {
          "title": "A chapel with unusual paintings",
          "text": "The Chapel of St George is among the castle’s oldest masonry structures. In 1747, it was decorated with the coats of arms of provincial governors. Such secular imagery is unusual in a church: this little chapel brings religious and regional history together."
        }
      },
      {
        "id": "palatium-feasts",
        "title": "Dvorana za pomembne goste",
        "text": "Palacij je bil reprezentančna dvorana, kjer je deželni glavar prirejal sprejeme in gostije. Iz časa Herberta Turjaškega je opisana poslikana jedilnica z okroglo mizo in dvanajstimi sedeži. Za mirnimi grajskimi zidovi so nekoč potekala tudi slovesna srečanja.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://www.ljubljanskigrad.si/sl/zakaj-na-grad/grajski-prostori/"
          }
        ],
        "en": {
          "title": "A hall for important guests",
          "text": "The Palatium was a ceremonial hall where the provincial governor held receptions and feasts. An account from Herbert of Auersperg’s time describes a painted dining room with a round table and twelve seats. Formal gatherings once took place behind these quiet castle walls."
        }
      },
      {
        "id": "courtyard-vine",
        "title": "Trta, ki povezuje dve mesti",
        "text": "Na grajskem dvorišču raste potomka najstarejše trte z mariborskega Lenta. Ljubljanski grad tako hrani tudi živo povezavo z drugim slovenskim mestom. Med kamnom in tlakovanimi potmi ima svojo zgodbo tudi rastlina, ki raste iz leta v leto.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://www.ljubljanskigrad.si/sl/zakaj-na-grad/grajski-vinograd-in-vinoteka/"
          }
        ],
        "en": {
          "title": "A vine linking two cities",
          "text": "A descendant of the oldest vine from Maribor’s Lent district grows in the castle courtyard. Ljubljana Castle thus keeps a living connection with another Slovenian city. Among the stones and paved paths, a plant growing year after year has a story of its own."
        }
      }
    ]
  }
];

STAGE_STORIES.push(...[
  {
    "praise": "BRAVO, RAZISKOVALEC GORNJEGA TRGA!",
    "message": "Dosegel si sv. Florijana. Raziskovanje Ljubljane se je začelo!",
    "stories": [
      {
        "id": "upper-layers",
        "title": "Ulica več obdobij",
        "text": "Na Gornjem trgu se srednjeveška razporeditev ulic srečuje z gotskimi, renesančnimi in baročnimi detajli. Ena fasada lahko skriva več zgodovinskih plasti.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/visitors/art-and-culture/ljubljanas-cultural-quarters/gornji-trg-creative-quarter"
          }
        ],
        "en": {
          "title": "A street of many ages",
          "text": "On Gornji trg, medieval streets meet Gothic, Renaissance and Baroque details. A single facade can conceal several layers of history."
        }
      },
      {
        "id": "upper-crafts",
        "title": "Mesto spretnih rok",
        "text": "Tu so nekoč delali krojači, mizarji, tkalci in drugi obrtniki. Gornji trg je bil tudi prostor izdelovanja, ne samo mestnega sprehajanja.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/visitors/art-and-culture/ljubljanas-cultural-quarters/gornji-trg-creative-quarter"
          }
        ],
        "en": {
          "title": "A place of skilled hands",
          "text": "Tailors, carpenters, weavers and other craftspeople once worked here. Gornji trg was a place of making things, as well as walking through town."
        }
      },
      {
        "id": "upper-vow",
        "title": "Obljuba po požaru",
        "text": "Po požaru leta 1660 so se meščani zaobljubili, da postavijo cerkev sv. Florijana. Stavba tako ohranja spomin na skupno stisko in pomoč.",
        "sources": [
          {
            "label": "ZRC SAZU",
            "url": "https://barok.zrc-sazu.si/spomeniki/florijan"
          }
        ],
        "en": {
          "title": "A promise after the fire",
          "text": "After the fire of 1660, citizens vowed to build St Florian’s Church. The building preserves a memory of shared hardship and support."
        }
      },
      {
        "id": "upper-building",
        "title": "Cerkev ni zrasla naenkrat",
        "text": "Gradnja sv. Florijana se je začela leta 1672. Ladja je bila končana leta 1676, zvonik leta 1680: tudi stara mesta so nastajala postopoma.",
        "sources": [
          {
            "label": "ZRC SAZU",
            "url": "https://barok.zrc-sazu.si/spomeniki/florijan"
          }
        ],
        "en": {
          "title": "A church built in stages",
          "text": "Work on St Florian’s began in 1672. The nave was finished in 1676 and the bell tower in 1680: old cities grew gradually too."
        }
      },
      {
        "id": "upper-route",
        "title": "Od cerkve proti gradu",
        "text": "Mimo sv. Florijana vodi pot v Ulico na grad. Gornji trg je zato tudi izhodišče za peš vzpon, ki povezuje mestne hiše z zelenim gričem.",
        "sources": [
          {
            "label": "Ljubljanski grad",
            "url": "https://www.ljubljanskigrad.si/sl/nacrtovanje-obiska/kako-do-nas"
          }
        ],
        "en": {
          "title": "From the church to the castle",
          "text": "The route past St Florian’s leads to Ulica na grad. Gornji trg also starts a walking ascent linking city houses with the green hill."
        }
      }
    ]
  },
  {
    "praise": "ODLIČNO, MESTNI ODKRIVALEC!",
    "message": "Pri Robbovem vodnjaku si osvojil še en del mesta.",
    "stories": [
      {
        "id": "town-centre",
        "title": "Središče srednjeveškega mesta",
        "text": "Mestni trg je bil eno mestnih središč že v 12. stoletju. Za današnjimi pročelji se skriva prostor z mnogo daljšo zgodovino.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/mestni-trg-square"
          }
        ],
        "en": {
          "title": "A medieval centre",
          "text": "Mestni trg was already a city centre in the twelfth century. Behind today’s facades lies a place with a much longer history."
        }
      },
      {
        "id": "town-earthquake",
        "title": "Ko je mesto dobilo novo podobo",
        "text": "Potres leta 1511 je poškodoval srednjeveške stavbe. Njihovo mesto so pozneje prevzele renesančne in baročne hiše, ki oblikujejo današnji trg.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/mestni-trg-square"
          }
        ],
        "en": {
          "title": "How the square changed",
          "text": "The earthquake of 1511 damaged medieval buildings. Renaissance and Baroque houses later took their place, shaping the square seen today."
        }
      },
      {
        "id": "town-hall",
        "title": "Tri imena za isto hišo",
        "text": "Mestna hiša, Magistrat in Rotovž označujejo isto stavbo. Današnjo podobo je dobila med letoma 1717 in 1719; tu je sedež mestne občine.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/town-hall"
          }
        ],
        "en": {
          "title": "Three names, one building",
          "text": "Mestna hiša, Magistrat and Rotovž name the same Town Hall. Its present appearance dates to 1717–1719; it houses Ljubljana’s municipal government."
        }
      },
      {
        "id": "town-rivers",
        "title": "Reke iz kamna",
        "text": "Robbove tri rečne postave tradicionalno predstavljajo Savo, Ljubljanico in Krko. Tloris vodnjaka spominja na star ljubljanski trilistni mestni pečat.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/robba-fountain-the-fountain-of-three-carniolan-rivers"
          }
        ],
        "en": {
          "title": "Rivers carved in stone",
          "text": "Robba’s three river figures traditionally represent the Sava, Ljubljanica and Krka. The fountain’s plan recalls Ljubljana’s old three-lobed town seal."
        }
      },
      {
        "id": "town-courtyard",
        "title": "Še en vodnjak za vogalom",
        "text": "V arkadnem dvorišču Mestne hiše stoji Robbov Narcisov vodnjak. Sem je prišel z gradu Bokalce: včasih se znamenitost skriva za vhodom.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/town-hall"
          }
        ],
        "en": {
          "title": "Another fountain inside",
          "text": "Robba’s Narcissus Fountain stands in the Town Hall’s arcaded courtyard. It came from Bokalce Castle: sometimes a landmark hides behind the entrance."
        }
      }
    ]
  },
  {
    "praise": "BRAVO, POZNAVALEC STAREGA MESTA!",
    "message": "Strehe in balkoni so za teboj. Herkulov vodnjak označuje tvoj uspeh.",
    "stories": [
      {
        "id": "old-origins",
        "title": "Staro ime, stara naselbina",
        "text": "Stari trg sodi v najzgodnejši naseljeni del srednjeveške Ljubljane. Skupaj z drugimi starimi trgi objema vznožje grajskega griča.",
        "sources": [
          {
            "label": "Imago Sloveniae",
            "url": "https://test.imagosloveniae.net/en/prizorisce/old-square-ljubljana/"
          }
        ],
        "en": {
          "title": "An old name and settlement",
          "text": "Stari trg belongs to medieval Ljubljana’s earliest settled area. Together with the other old squares, it wraps around the foot of Castle Hill."
        }
      },
      {
        "id": "old-interiors",
        "title": "Za baročno fasado",
        "text": "Baročna pročelja Starega trga lahko skrivajo srednjeveške notranjosti. V 17. in 18. stoletju so hiše predelovali in povezovali s sosednjimi.",
        "sources": [
          {
            "label": "Imago Sloveniae",
            "url": "https://test.imagosloveniae.net/en/prizorisce/old-square-ljubljana/"
          }
        ],
        "en": {
          "title": "Behind a Baroque facade",
          "text": "Stari trg’s Baroque facades can hide medieval interiors. In the seventeenth and eighteenth centuries, houses were remodelled and joined to neighbouring buildings."
        }
      },
      {
        "id": "old-hercules",
        "title": "Dva Herkula, dve mesti",
        "text": "Vodnjak na stiku Starega in Gornjega trga je sodobna predelava starejšega. Stari Herkulov kip z levom je ohranjen v preddverju Mestne hiše.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/town-hall"
          }
        ],
        "en": {
          "title": "Two places for Hercules",
          "text": "The fountain where Stari trg meets Gornji trg reinterprets an older monument. The old Hercules statue with a lion survives in the Town Hall vestibule."
        }
      },
      {
        "id": "old-mansion",
        "title": "Mestni dom stiških menihov",
        "text": "Stiški menihi so si tu med letoma 1628 in 1630 zgradili mestno rezidenco. V njej so med obiski Ljubljane bivali opati, menihi in gostje.",
        "sources": [
          {
            "label": "e-Stična",
            "url": "https://www.e-sticna.si/starejsa-zgodovina/zanimivosti-iz-sticne-in-okolice/"
          }
        ],
        "en": {
          "title": "A city home for monks",
          "text": "Monks from Stična built a city residence here in 1628–1630. Abbots, monks and guests stayed there when visiting Ljubljana."
        }
      },
      {
        "id": "old-hidden-court",
        "title": "Dvorišče za simetrijo",
        "text": "Stiški dvorec ima notranje dvorišče in nesimetrično razporejene prostore. Urejeno zunanje pročelje te notranje nepravilnosti spretno prikrije.",
        "sources": [
          {
            "label": "e-Stična",
            "url": "https://www.e-sticna.si/starejsa-zgodovina/zanimivosti-iz-sticne-in-okolice/"
          }
        ],
        "en": {
          "title": "A courtyard behind the symmetry",
          "text": "Stična Mansion has an inner courtyard and asymmetrically arranged rooms. Its orderly facade cleverly disguises the irregular layout inside."
        }
      }
    ]
  },
  {
    "praise": "ODLIČNO, PRISPEL SI DO PESNIKA!",
    "message": "Tromostovje in Prešernov trg sta raziskana. Čaka te še tržnica!",
    "stories": [
      {
        "id": "square-poet",
        "title": "Pesnik sredi mesta",
        "text": "Osrednji trg zaznamuje pesnik France Prešeren. Spomenik arhitekta Maksa Fabianija in kiparja Ivana Zajca so odkrili leta 1905.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/presernov-trg-square"
          }
        ],
        "en": {
          "title": "A poet at the centre",
          "text": "Poet France Prešeren marks the central square. The monument by architect Maks Fabiani and sculptor Ivan Zajc was unveiled in 1905."
        }
      },
      {
        "id": "square-muse",
        "title": "Kdo stoji nad pesnikom?",
        "text": "Nad Prešernom je muza pesništva z lovorovo vejico. Spomenik tako poleg človeka prikazuje tudi navdih za ustvarjanje.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/presernov-trg-square"
          }
        ],
        "en": {
          "title": "Who stands above the poet?",
          "text": "Above Prešeren stands the muse of poetry holding a laurel branch. The monument represents both a person and the inspiration behind creative work."
        }
      },
      {
        "id": "square-julija",
        "title": "Pogled čez trg",
        "text": "S pročelja na Wolfovi ulici proti Prešernu simbolično zre podoba Julije Primic. Mestna fasada tako postane del pesniške zgodbe.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/presernov-trg-square"
          }
        ],
        "en": {
          "title": "A glance across the square",
          "text": "An image of Julija Primic on a facade in Wolfova ulica symbolically faces Prešeren. A city facade becomes part of a poetic story."
        }
      },
      {
        "id": "square-bridges",
        "title": "En most je postal trije",
        "text": "Srednji kamniti most stoji od leta 1842. Plečnik je med letoma 1929 in 1932 dodal dva mostova za pešce in ustvaril Tromostovje.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/triple-bridge"
          }
        ],
        "en": {
          "title": "One bridge became three",
          "text": "The central stone bridge dates to 1842. Between 1929 and 1932, Plečnik added two pedestrian bridges to create the Triple Bridge."
        }
      },
      {
        "id": "square-rebuild",
        "title": "Trg po potresu",
        "text": "Po potresu leta 1895 so ob trgu zrasle nove meščanske palače. Zato tu ob baročni cerkvi srečaš tudi mlajšo mestno arhitekturo.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/presernov-trg-square"
          }
        ],
        "en": {
          "title": "A square rebuilt",
          "text": "New town palaces rose around the square after the earthquake of 1895. Younger urban architecture therefore stands beside the Baroque church."
        }
      }
    ]
  },
  {
    "praise": "LJUBLJANA JE TVOJA!",
    "message": "Opravil si vseh deset stopenj: vzpon na grad in raziskovanje petih mestnih prizorišč.",
    "stories": [
      {
        "id": "market-many",
        "title": "Več kot en trg",
        "text": "Osrednja tržnica povezuje odprta Vodnikov in Pogačarjev trg, pokrite prostore ter trgovinice ob reki. To je sklop različnih mestnih prostorov.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/central-market"
          }
        ],
        "en": {
          "title": "More than one square",
          "text": "The Central Market combines open-air Vodnikov and Pogačarjev squares, covered spaces and riverside shops: several city places working together."
        }
      },
      {
        "id": "market-curve",
        "title": "Stavba sledi reki",
        "text": "Plečnikova pokrita tržnica je nastajala med letoma 1940 in 1944. Njena dolga ukrivljena zasnova sledi toku Ljubljanice.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/visitors/sights-and-activities/plecniks-ljubljana/"
          }
        ],
        "en": {
          "title": "Following the river",
          "text": "Plečnik’s covered market was built in 1940–1944. Its long, curved design follows the course of the Ljubljanica."
        }
      },
      {
        "id": "market-levels",
        "title": "Dve etaži ob vodi",
        "text": "Pokrita tržnica ima dve etaži. Spodaj ob reki je ribja tržnica: za stebriščem se skriva več, kot pokaže prvi pogled.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/central-market"
          }
        ],
        "en": {
          "title": "Two storeys by the water",
          "text": "The covered market has two storeys. A fish market occupies the lower level by the river: more hides behind the colonnade."
        }
      },
      {
        "id": "market-colours",
        "title": "Tržnica ni samo zelenjava",
        "text": "Poleg sadja in zelenjave na odprti tržnici najdeš tudi cvetje in sadike. Barve stojnic se spreminjajo z naravo in ponudbo.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/central-market"
          }
        ],
        "en": {
          "title": "More than vegetables",
          "text": "Alongside fruit and vegetables, the open market offers flowers and young plants. Its stalls change colour with nature and the produce available."
        }
      },
      {
        "id": "market-meet",
        "title": "Prostor srečevanja",
        "text": "Ljubljanska tržnica je tradicionalno tudi prostor druženja. Ob nakupu se srečujejo poti in ljudje: mestni vsakdan je del njene zgodbe.",
        "sources": [
          {
            "label": "Turizem Ljubljana",
            "url": "https://www.visitljubljana.com/en/poi/central-market"
          }
        ],
        "en": {
          "title": "A place to meet",
          "text": "Ljubljana’s market is traditionally a social meeting place too. Shopping brings people and paths together: everyday life belongs to its story."
        }
      }
    ]
  }
]);

// A per-stage shuffled bag: consume all five before starting the next cycle.
// Queue and last ID live alongside progress, so refreshes keep the same cycle.
function chooseStageStory(index){
 const pool=STAGE_STORIES[index].stories,ids=pool.map(story=>story.id);
 if(!SAVE.storyCycles||typeof SAVE.storyCycles!=='object'||Array.isArray(SAVE.storyCycles))SAVE.storyCycles={};
 const raw=SAVE.storyCycles[index],state=raw&&typeof raw==='object'?raw:{};
 const last=ids.includes(state.last)?state.last:null;
 let remaining=Array.isArray(state.remaining)?[...new Set(state.remaining.filter(id=>ids.includes(id)&&id!==last))]:[];
 if(!remaining.length){
  remaining=[...ids];
  for(let i=remaining.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[remaining[i],remaining[j]]=[remaining[j],remaining[i]]}
  if(remaining.length>1&&remaining[0]===last){const swap=1+Math.floor(Math.random()*(remaining.length-1));[remaining[0],remaining[swap]]=[remaining[swap],remaining[0]]}
 }
 const selected=remaining.shift();
 SAVE.storyCycles[index]={remaining,last:selected};
 save();
 return pool.find(story=>story.id===selected);
}

let completionView=null;
function showStageComplete(index,result,selectedStory=null){
 const stage=STAGE_STORIES[index],story=selectedStory||chooseStageStory(index);
 completionView={index,result,story};
 const next=index===4?['RAZIŠČI LJUBLJANO →',()=>start(5)]:index<LEVELS.length-1?['NASLEDNJA STOPNJA →',()=>start(index+1)]:['ZNOVA NA POT',()=>start(0,true)];
 dialog(`${stageNumber(index)} / ${LEVELS.length} · ${tr(LEVELS[index].name).toUpperCase()} · ${tr('OPRAVLJENO')}`,stage.praise,stage.message,[next,['IZBOR STOPENJ',menu]]);
 const card=document.querySelector('.modal-card'),extra=$('modalExtra');card.classList.add('completion-card');
 const picture=document.createElement('img');picture.className='completion-picture';picture.src=STAGE_BACKGROUNDS[index];picture.alt=tr(LEVELS[index].name)+tr(' — ozadje opravljene stopnje');picture.width=600;picture.height=140;
 card.prepend(picture);
 const stats=document.createElement('div');stats.className='completion-stats';
 const seconds=Math.max(0,Math.floor(result.elapsed)),time=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
 for(const [label,value]of [['LUSKE',String(result.scales)+' × 100'],['TOČKE',String(result.scales*100)],['REKORD',String(result.best)],['ČAS POSKUSA',time]]){const item=document.createElement('div'),caption=document.createElement('span'),number=document.createElement('strong');caption.textContent=tr(label);number.textContent=value;item.append(caption,number);stats.append(item)}
 const section=document.createElement('section');section.className='completion-story';section.setAttribute('aria-labelledby','storyTitle');
 const tag=document.createElement('div');tag.className='eyebrow';tag.textContent=tr('ZGODBA IZ OZADJA')+' · '+(stage.stories.indexOf(story)+1)+' / '+stage.stories.length;
 const title=document.createElement('h3');title.id='storyTitle';title.textContent=LANG==='en'?story.en.title:story.title;
 const paragraph=document.createElement('p');paragraph.textContent=LANG==='en'?story.en.text:story.text;
 const sources=document.createElement('div');sources.className='story-sources';sources.append(document.createTextNode(tr('Vir: ')));
 story.sources.forEach((source,i)=>{if(i)sources.append(document.createTextNode(' · '));const link=document.createElement('a');link.href=source.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=tr(source.label)+' ↗';link.setAttribute('aria-label',tr(source.label)+tr(' — vir zgodbe (nov zavihek)'));sources.append(link)});
 section.append(tag,title,paragraph,sources);extra.replaceChildren(section,stats);Expedition.completion(extra,index,result);extra.hidden=false;card.scrollTop=0;
 $('modalButtons').querySelector('button')?.focus({preventScroll:true});
}
