/* ============================================================
   LJÓÐIN  –  hér skrifar þú ljóðin.

   Svona lítur eitt ljóð út:

       --- dagur 1 ---
       Titill: Nafn ljóðsins
       Höfundur: Nafn skáldsins
       Texti:
       Nú er frost á [[Fróni]],
       [[heil lína sem vantar]]

   •  Settu [[ ]] utan um það sem á að vanta, eitt orð eða heila línu.
   •  Það mega vera eins margar eyður og þú vilt í sama ljóði.
   •  Auð lína í textanum býr til nýtt erindi.
   •  Ef fleiri en eitt svar er rétt: [[Fróni|landi]]  (strik á milli).
   •  Súkkulaðimolinn í glugganum velst sjálfkrafa eftir ljóðinu (krummi -> hrafn).
      Til að velja mola handvirkt, bættu við línu undir höfundi, t.d.   Mynd: krummi
      (nöfnin eru í kodi/sukkuladimolar.js)
   •  Gluggi án texta segir bara „Ljóðið er ekki komið enn“.

   •  Gáta: hafðu titilinn „Gáta“ og svarið svona:   Svar: [[Snjór|Snjórinn]]
      Veldu Mynd: sem sýnir ekki svarið.

   Ekki eyða línunum sem byrja á --- dagur
   og ekki nota táknið ` (öfugt högg) í ljóðunum.
   Mundu að vista skrána og endurhlaða síðuna (Cmd+R).
   ============================================================ */
const LJOD = String.raw`

--- dagur 1 ---
Titill: Aðventukransinn
Höfundur: Tómas Karl Müller
Texti:
Á kransinum standa kertin [[fjögur]],
og amma segir okkur sögur.
Hvern sunnudag bætist eitt ljós við,
þar til jólin koma með frið.


--- dagur 2 ---
Titill: Fyrsti snjórinn
Höfundur: Tómas Karl Müller
Texti:
Í morgun var allt orðið hvítt,
kalt og hreint og alveg [[nýtt]].
Ég dreg sleðann upp á hól
og hlakka til að halda [[jól]].



--- dagur 3 ---
Titill: Piparkökur
Höfundur: Tómas Karl Müller
Texti: 
Við bökum piparkökur í dag,
og útvarpið spilar [[jólalag]].
Við skerum út hjörtu og menn,
borðum svo flestar, þrjár í senn.



--- dagur 4 ---
Titill: Jól í sveitinni
Höfundur: Ívar Örn Ketilsson
Texti:
Á bænum snjóar hljótt í nótt,
og kindurnar sofa vært og [[rótt]].
Í stofunni skín hlýtt og gult ljós,
á gluggann sest hvít og fíngerð [[frostrós]].



--- dagur 5 ---
Titill: Laufabrauð
Höfundur: Tómas Karl Müller
Texti:
Við sitjum öll við borðið saman,
það er svo notalegt og gaman.
Með hníf við [[skerum]] laufin smá,
og brauðið er orðið fallegt að sjá.



--- dagur 6 ---
Titill: Jólakort
Höfundur:  Tómas Karl Müller
Texti:
Ég skrifa kort til ömmu og [[afa]],
það vilja þau svo gjarnan hafa.
Ég teikna jólatré og [[stjörnu]] með,
það fallegasta sem þau hafa séð.



--- dagur 7 ---
Titill: Snjókarlinn
Höfundur: Tómas Karl Müller
Texti:
Úti í garði stendur karl úr [[snjó]],
með [[gulrót]] sem nef, og mamma hló.
Hann stendur þar kyrr og brosir breitt,
en kuldann finnur hann ekki neitt.



--- dagur 8 ---
Titill: Gáta
Höfundur: Ívar Örn Ketilsson og Tómas Karl Müller
Mynd: bók
Texti:
Ég er hvítur og kaldur
og fell af himni.
Hvað er ég?

Svar: [[Snjór|Snjórinn]]


--- dagur 9 ---
Titill: Gáta
Höfundur: Ívar Örn Ketilsson og Tómas Karl Müller
Mynd: bjalla
Texti:
Ég er vafinn í pappír
og bíð undir jólatrénu.
Hvað er ég?

Svar: [[Jólapakki|Jólapakkinn|Pakki|Pakkinn|Jólagjöf|Jólagjöfin|Gjöf|Gjöfin]]


--- dagur 10 ---
Titill: Kertaljós
Höfundur: Ívar Örn Ketilsson
Texti:
Úti ríkir myrkrið hljótt,
köld og löng er [[vetrarnótt]].
En kertið logar, lítið og bjart,
og lýsir upp allt sem áður var [[svart]].



--- dagur 11 ---
Titill: Gáta
Höfundur: Ívar Örn Ketilsson og Tómas Karl Müller
Mynd: máni
Texti:
Börnin setja mig út í gluggann
á kvöldin í desember.
Hvað er ég?

Svar: [[Skór|Skórinn|Skórnir]]


--- dagur 12 ---
Titill: Gáta
Höfundur: Ívar Örn Ketilsson og Tómas Karl Müller
Mynd: hús
Texti:
Ég er hvítur karl
með gulrót fyrir nef.
Hvað er ég?

Svar: [[Snjókarl|Snjókarlinn|Snjókall|Snjókallinn]]


--- dagur 13 ---
Titill: Gáta
Höfundur: Ívar Örn Ketilsson og Tómas Karl Müller
Mynd: engill
Texti:
Ég er brún og krydduð kaka,
oft í laginu eins og hjarta.
Hvað er ég?

Svar: [[Piparkaka|Piparkakan|Piparkökur|Piparkökurnar]]


--- dagur 14 ---
Titill: Gáta
Höfundur: Ívar Örn Ketilsson og Tómas Karl Müller
Mynd: bók
Texti:
Við dönsum græn á himninum
á dimmum vetrarnóttum.
Hvað erum við?

Svar: [[Norðurljós|Norðurljósin|Norðurljósið]]


--- dagur 15 ---
Titill: Gáta
Höfundur: Ívar Örn Ketilsson og Tómas Karl Müller
Mynd: jólatré
Texti:
Þú setur mig á hendurnar
þegar það er kalt úti.
Hvað er ég?

Svar: [[Vettlingar|Vettlingarnir|Vettlingur|Vettlingurinn|Hanskar|Hanskarnir|Hanski|Lúffur|Lúffa]]


--- dagur 16 ---
Titill: Gáta
Höfundur: Ívar Örn Ketilsson og Tómas Karl Müller
Mynd: kóróna
Texti:
Ég er með kveik og loga,
og ég bráðna þegar ég brenn.
Hvað er ég?

Svar: [[Kerti|Kertið|Jólakerti|Kertaljós]]


--- dagur 17 ---
Titill: Jólatréð
Höfundur: Tómas Karl Müller
Texti:
Jólatréð er grænt og hátt,
glitrar rautt og gyllt og [[blátt]].
Efst á toppnum stjarna [[skín]],
undir því bíður gjöfin mín.



--- dagur 18 ---
Titill: Gáta
Höfundur: Ívar Örn Ketilsson og Tómas Karl Müller
Mynd: bjalla
Texti:
Ég er stór köttur
sem étur þá sem fá engin ný föt.
Hvað er ég?

Svar: [[Jólakötturinn|Jólaköttur]]


--- dagur 19 ---
Titill: Gáta
Höfundur: Ívar Örn Ketilsson og Tómas Karl Müller
Mynd: máni
Texti:
Ég er falin í grautnum,
og sá sem finnur mig fær gjöf.
Hvað er ég?

Svar: [[Mandla|Mandlan|Möndlur]]


--- dagur 20 ---
Titill: Gáta
Höfundur: Ívar Örn Ketilsson og Tómas Karl Müller
Mynd: engill
Texti:
Ég er bréf með mynd
sem þú sendir vinum um jólin.
Hvað er ég?

Svar: [[Jólakort|Jólakortið|Kort|Kortið]]


--- dagur 21 ---
Titill: Gáta
Höfundur: Ívar Örn Ketilsson og Tómas Karl Müller
Mynd: nóta
Texti:
Ég er kaldur og háll
og er bara frosið vatn.
Hvað er ég?

Svar: [[Ís|Ísinn|Klaki|Klakinn]]


--- dagur 22 ---
Titill: Gáta
Höfundur: Ívar Örn Ketilsson og Tómas Karl Müller
Mynd: bók
Texti:
Ég er þunnt brauð
sem fólk sker falleg mynstur í fyrir jólin.
Hvað er ég?

Svar: [[Laufabrauð|Laufabrauðið]]


--- dagur 23 ---
Titill: Gáta
Höfundur: Ívar Örn Ketilsson og Tómas Karl Müller
Mynd: gjöf
Texti:
Ég sit efst á jólatrénu
og skín skært.
Hvað er ég?

Svar: [[Stjarna|Stjarnan|Jólastjarna|Jólastjarnan]]


--- dagur 24 ---
Titill: Aðfangadagur
Höfundur: Ívar Örn Ketilsson
Texti:
Kirkjuklukkur hringja klukkan [[sex|6]],
og gleðin innra með mér vex.
Við setjumst öll við jólaborð
og segjum hlý og falleg [[orð]].



`;
