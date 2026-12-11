/* ============================================================
   SAGNBEYGINGARNAR  –  hér breytir þú sögnunum.

   Yfirfarið beygingarnar á  https://bin.arnastofnun.is

   SVONA SKRIFAR ÞÚ:
        sögn: fara
        nútíð: fer, ferð, fer, förum, farið, fara
        þátíð: fór, fórst, fór, fórum, fóruð, fóru

   •  Persónurnar eru alltaf í þessari röð, með kommu á milli:
         ég, þú, hann/hún/það, við, þið, þeir/þær/þau
   •  Ef tvær myndir eru réttar seturðu / á milli:  hef/hefi
   •  Erfiðleikastigin byrja á línu eins og:   == Létt ==
   •  Ekki nota táknið ` (öfugt högg) og ekki eyða því sem er
      fremst og aftast.
   ============================================================ */

// Hve margar sagnir eru í einum leik
const SAGNBEYGING_ORD = 5;

const SAGNBEYGINGAR = String.raw`

== Létt ==

sögn: kalla
nútíð: kalla, kallar, kallar, köllum, kallið, kalla
þátíð: kallaði, kallaðir, kallaði, kölluðum, kölluðuð, kölluðu

sögn: tala
nútíð: tala, talar, talar, tölum, talið, tala
þátíð: talaði, talaðir, talaði, töluðum, töluðuð, töluðu

sögn: borða
nútíð: borða, borðar, borðar, borðum, borðið, borða
þátíð: borðaði, borðaðir, borðaði, borðuðum, borðuðuð, borðuðu

sögn: dansa
nútíð: dansa, dansar, dansar, dönsum, dansið, dansa
þátíð: dansaði, dansaðir, dansaði, dönsuðum, dönsuðuð, dönsuðu

sögn: baka
nútíð: baka, bakar, bakar, bökum, bakið, baka
þátíð: bakaði, bakaðir, bakaði, bökuðum, bökuðuð, bökuðu

sögn: opna
nútíð: opna, opnar, opnar, opnum, opnið, opna
þátíð: opnaði, opnaðir, opnaði, opnuðum, opnuðuð, opnuðu

sögn: hoppa
nútíð: hoppa, hoppar, hoppar, hoppum, hoppið, hoppa
þátíð: hoppaði, hoppaðir, hoppaði, hoppuðum, hoppuðuð, hoppuðu

sögn: pakka
nútíð: pakka, pakkar, pakkar, pökkum, pakkið, pakka
þátíð: pakkaði, pakkaðir, pakkaði, pökkuðum, pökkuðuð, pökkuðu

== Miðlungs ==

sögn: læra
nútíð: læri, lærir, lærir, lærum, lærið, læra
þátíð: lærði, lærðir, lærði, lærðum, lærðuð, lærðu

sögn: heyra
nútíð: heyri, heyrir, heyrir, heyrum, heyrið, heyra
þátíð: heyrði, heyrðir, heyrði, heyrðum, heyrðuð, heyrðu

sögn: horfa
nútíð: horfi, horfir, horfir, horfum, horfið, horfa
þátíð: horfði, horfðir, horfði, horfðum, horfðuð, horfðu

sögn: segja
nútíð: segi, segir, segir, segjum, segið, segja
þátíð: sagði, sagðir, sagði, sögðum, sögðuð, sögðu

sögn: kaupa
nútíð: kaupi, kaupir, kaupir, kaupum, kaupið, kaupa
þátíð: keypti, keyptir, keypti, keyptum, keyptuð, keyptu

sögn: skreyta
nútíð: skreyti, skreytir, skreytir, skreytum, skreytið, skreyta
þátíð: skreytti, skreyttir, skreytti, skreyttum, skreyttuð, skreyttu

sögn: vaka
nútíð: vaki, vakir, vakir, vökum, vakið, vaka
þátíð: vakti, vaktir, vakti, vöktum, vöktuð, vöktu

sögn: hafa
nútíð: hef/hefi, hefur, hefur, höfum, hafið, hafa
þátíð: hafði, hafðir, hafði, höfðum, höfðuð, höfðu

== Erfitt ==

sögn: vera
nútíð: er, ert, er, erum, eruð, eru
þátíð: var, varst, var, vorum, voruð, voru

sögn: fara
nútíð: fer, ferð, fer, förum, farið, fara
þátíð: fór, fórst, fór, fórum, fóruð, fóru

sögn: koma
nútíð: kem, kemur, kemur, komum, komið, koma
þátíð: kom, komst, kom, komum, komuð, komu

sögn: gefa
nútíð: gef, gefur, gefur, gefum, gefið, gefa
þátíð: gaf, gafst, gaf, gáfum, gáfuð, gáfu

sögn: taka
nútíð: tek, tekur, tekur, tökum, takið, taka
þátíð: tók, tókst, tók, tókum, tókuð, tóku

sögn: sjá
nútíð: sé, sérð, sér, sjáum, sjáið, sjá
þátíð: sá, sást, sá, sáum, sáuð, sáu

sögn: syngja
nútíð: syng, syngur, syngur, syngjum, syngið, syngja
þátíð: söng, söngst, söng, sungum, sunguð, sungu

sögn: vilja
nútíð: vil, vilt, vill, viljum, viljið, vilja
þátíð: vildi, vildir, vildi, vildum, vilduð, vildu

sögn: geta
nútíð: get, getur, getur, getum, getið, geta
þátíð: gat, gast, gat, gátum, gátuð, gátu

sögn: sofa
nútíð: sef, sefur, sefur, sofum, sofið, sofa
þátíð: svaf, svafst, svaf, sváfum, sváfuð, sváfu

`;
