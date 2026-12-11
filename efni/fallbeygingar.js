/* ============================================================
   FALLBEYGINGARNAR  –  hér breytir þú orðunum.

   ATHUGIÐ:  Beygingarnar eru fengnar úr Beygingarlýsingu íslensks
   nútímamáls (BÍN) hjá Árnastofnun. Þegar þú bætir við orði skaltu
   ALLTAF yfirfara það á  https://bin.arnastofnun.is

   SVONA SKRIFAR ÞÚ:
   •  Hvert orð er fimm línur: orð, eintala, fleirtala og svo
      eintala og fleirtala með greini.
   •  Föllin eru alltaf í þessari röð, með kommu á milli:
         nefnifall, þolfall, þágufall, eignarfall
         (hér er)   (um)     (frá)     (til)
   •  Ef tvær beygingar eru réttar seturðu / á milli:  strák/stráki
   •  Erfiðleikastigin byrja á línu eins og:   == Létt ==
         Létt      = án greinis
         Miðlungs  = með greini
         Erfitt    = ýmist án greinis eða með greini
   •  Ekki nota táknið ` (öfugt högg) og ekki eyða því sem er
      fremst og aftast.

   Gögn: Beygingarlýsing íslensks nútímamáls. Stofnun Árna
   Magnússonar í íslenskum fræðum. Höfundur og ritstjóri Kristín
   Bjarnadóttir. Leyfi: CC BY-SA 4.0.
   ============================================================ */

// Hve margar sekúndur þú hefur fyrir hvert orð
const FALLBEYGING_SEKUNDUR = 60;

// Hve mörg orð eru í einum leik
const FALLBEYGING_ORD = 5;

const FALLBEYGINGAR = String.raw`

== Létt ==

orð: hestur
eintala: hestur, hest, hesti, hests
fleirtala: hestar, hesta, hestum, hesta
eintala með greini: hesturinn, hestinn, hestinum, hestsins
fleirtala með greini: hestarnir, hestana, hestunum, hestanna

orð: borð
eintala: borð, borð, borði, borðs
fleirtala: borð, borð, borðum, borða
eintala með greini: borðið, borðið, borðinu, borðsins
fleirtala með greini: borðin, borðin, borðunum, borðanna

orð: bók
eintala: bók, bók, bók, bókar
fleirtala: bækur, bækur, bókum, bóka
eintala með greini: bókin, bókina, bókinni, bókarinnar
fleirtala með greini: bækurnar, bækurnar, bókunum, bókanna

orð: hundur
eintala: hundur, hund, hundi, hunds
fleirtala: hundar, hunda, hundum, hunda
eintala með greini: hundurinn, hundinn, hundinum, hundsins
fleirtala með greini: hundarnir, hundana, hundunum, hundanna

orð: stelpa
eintala: stelpa, stelpu, stelpu, stelpu
fleirtala: stelpur, stelpur, stelpum, stelpna
eintala með greini: stelpan, stelpuna, stelpunni, stelpunnar
fleirtala með greini: stelpurnar, stelpurnar, stelpunum, stelpnanna

orð: bíll
eintala: bíll, bíl, bíl, bíls
fleirtala: bílar, bíla, bílum, bíla
eintala með greini: bíllinn, bílinn, bílnum, bílsins
fleirtala með greini: bílarnir, bílana, bílunum, bílanna

orð: hús
eintala: hús, hús, húsi, húss
fleirtala: hús, hús, húsum, húsa
eintala með greini: húsið, húsið, húsinu, hússins
fleirtala með greini: húsin, húsin, húsunum, húsanna

orð: blóm
eintala: blóm, blóm, blómi, blóms
fleirtala: blóm, blóm, blómum, blóma
eintala með greini: blómið, blómið, blóminu, blómsins
fleirtala með greini: blómin, blómin, blómunum, blómanna

orð: strákur
eintala: strákur, strák, strák/stráki, stráks
fleirtala: strákar, stráka, strákum, stráka
eintala með greini: strákurinn, strákinn, stráknum, stráksins
fleirtala með greini: strákarnir, strákana, strákunum, strákanna

orð: penni
eintala: penni, penna, penna, penna
fleirtala: pennar, penna, pennum, penna
eintala með greini: penninn, pennann, pennanum, pennans
fleirtala með greini: pennarnir, pennana, pennunum, pennanna

== Miðlungs ==

orð: köttur
eintala: köttur, kött, ketti, kattar
fleirtala: kettir, ketti, köttum, katta
eintala með greini: kötturinn, köttinn, kettinum, kattarins
fleirtala með greini: kettirnir, kettina, köttunum, kattanna

orð: barn
eintala: barn, barn, barni, barns
fleirtala: börn, börn, börnum, barna
eintala með greini: barnið, barnið, barninu, barnsins
fleirtala með greini: börnin, börnin, börnunum, barnanna

orð: kona
eintala: kona, konu, konu, konu
fleirtala: konur, konur, konum, kvenna
eintala með greini: konan, konuna, konunni, konunnar
fleirtala með greini: konurnar, konurnar, konunum, kvennanna

orð: stjarna
eintala: stjarna, stjörnu, stjörnu, stjörnu
fleirtala: stjörnur, stjörnur, stjörnum, stjarna
eintala með greini: stjarnan, stjörnuna, stjörnunni, stjörnunnar
fleirtala með greini: stjörnurnar, stjörnurnar, stjörnunum, stjarnanna

orð: jökull
eintala: jökull, jökul, jökli, jökuls
fleirtala: jöklar, jökla, jöklum, jökla
eintala með greini: jökullinn, jökulinn, jöklinum, jökulsins
fleirtala með greini: jöklarnir, jöklana, jöklunum, jöklanna

orð: auga
eintala: auga, auga, auga, auga
fleirtala: augu, augu, augum, augna
eintala með greini: augað, augað, auganu, augans
fleirtala með greini: augun, augun, augunum, augnanna

orð: hjarta
eintala: hjarta, hjarta, hjarta, hjarta
fleirtala: hjörtu, hjörtu, hjörtum, hjartna
eintala með greini: hjartað, hjartað, hjartanu, hjartans
fleirtala með greini: hjörtun, hjörtun, hjörtunum, hjartnanna

orð: dagur
eintala: dagur, dag, degi, dags
fleirtala: dagar, daga, dögum, daga
eintala með greini: dagurinn, daginn, deginum, dagsins
fleirtala með greini: dagarnir, dagana, dögunum, daganna

orð: vinur
eintala: vinur, vin, vini/vin, vinar
fleirtala: vinir, vini, vinum, vina
eintala með greini: vinurinn, vininn, vininum, vinarins
fleirtala með greini: vinirnir, vinina, vinunum, vinanna

orð: lykill
eintala: lykill, lykil, lykli, lykils
fleirtala: lyklar, lykla, lyklum, lykla
eintala með greini: lykillinn, lykilinn, lyklinum, lykilsins
fleirtala með greini: lyklarnir, lyklana, lyklunum, lyklanna

== Erfitt ==

orð: kýr
eintala: kýr, kú, kú, kýr
fleirtala: kýr, kýr, kúm, kúa
eintala með greini: kýrin, kúna, kúnni, kýrinnar
fleirtala með greini: kýrnar, kýrnar, kúnum, kúnna

orð: fingur
eintala: fingur, fingur, fingri, fingurs
fleirtala: fingur, fingur, fingrum, fingra
eintala með greini: fingurinn, fingurinn, fingrinum, fingursins
fleirtala með greini: fingurnir, fingurna, fingrunum, fingranna

orð: bróðir
eintala: bróðir, bróður, bróður, bróður
fleirtala: bræður, bræður, bræðrum, bræðra
eintala með greini: bróðirinn, bróðurinn, bróðurnum, bróðurins
fleirtala með greini: bræðurnir, bræðurna, bræðrunum, bræðranna

orð: fótur
eintala: fótur, fót, fæti, fótar
fleirtala: fætur, fætur, fótum, fóta
eintala með greini: fóturinn, fótinn, fætinum, fótarins
fleirtala með greini: fæturnir, fæturna, fótunum, fótanna

orð: maður
eintala: maður, mann, manni, manns
fleirtala: menn, menn, mönnum, manna
eintala með greini: maðurinn, manninn, manninum, mannsins
fleirtala með greini: mennirnir, mennina, mönnunum, mannanna

orð: móðir
eintala: móðir, móður, móður, móður
fleirtala: mæður, mæður, mæðrum, mæðra
eintala með greini: móðirin, móðurina, móðurinni, móðurinnar
fleirtala með greini: mæðurnar, mæðurnar, mæðrunum, mæðranna

orð: hönd
eintala: hönd, hönd, hendi, handar
fleirtala: hendur, hendur, höndum, handa
eintala með greini: höndin, höndina, hendinni, handarinnar
fleirtala með greini: hendurnar, hendurnar, höndunum, handanna

orð: ær
eintala: ær, á, á, ær
fleirtala: ær, ær, ám, áa
eintala með greini: ærin, ána, ánni, ærinnar
fleirtala með greini: ærnar, ærnar, ánum, ánna

orð: tönn
eintala: tönn, tönn, tönn, tannar
fleirtala: tennur, tennur, tönnum, tanna
eintala með greini: tönnin, tönnina, tönninni, tannarinnar
fleirtala með greini: tennurnar, tennurnar, tönnunum, tannanna

orð: skjöldur
eintala: skjöldur, skjöld, skildi, skjaldar
fleirtala: skildir, skildi, skjöldum, skjalda
eintala með greini: skjöldurinn, skjöldinn, skildinum, skjaldarins
fleirtala með greini: skildirnir, skildina, skjöldunum, skjaldanna

`;
