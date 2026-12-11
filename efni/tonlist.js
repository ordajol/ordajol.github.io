/* ============================================================
   TÓNLISTIN  –  hér breytir þú lögunum.

   SVONA SKRIFAR ÞÚ:     Lag – Flytjandi = hlekkur af YouTube
   •  Eitt lag í hverri línu, með = merki á milli.
   •  Til að eyða lagi eyðirðu bara línunni.
   •  Ekki nota táknið ` (öfugt högg) og ekki eyða því sem er
      fremst og aftast.

   Lögin spilast frá YouTube, í nýrri röð í hvert skipti.
   ============================================================ */

// true  = tónlistin byrjar þegar ýtt er á takka á forsíðunni
// false = tónlistin byrjar ekki nema ýtt sé á spila neðst
const TONLIST_BYRJAR_SJALF = true;

const TONLIST = String.raw`

Snjókorn falla – Laddi = https://www.youtube.com/watch?v=nqdfDF9OzBc
Ég hlakka svo til – Svala = https://www.youtube.com/watch?v=XWxGjBuUZ0Y
Jólahjól – Sniglabandið = https://www.youtube.com/watch?v=l7wC8r8Nzq8
Ef ég nenni – Helgi Björnsson = https://www.youtube.com/watch?v=5UrhvizEb6Q
Jól alla daga – Eiríkur Hauksson = https://www.youtube.com/watch?v=WWJJkzryrDo
Eitt lítið jólalag – Birgitta Haukdal = https://www.youtube.com/watch?v=fj1UVZ4uuMU
Skóinn út í glugga – Laddi = https://www.youtube.com/watch?v=gowuRj64DZk
Stúfur – Baggalútur og Friðrik Dór = https://www.youtube.com/watch?v=skv2GfVGeNk
Ó, Grýla – Ómar Ragnarsson = https://www.youtube.com/watch?v=nESRWKIxyWo
Þú og ég og jól – Svala = https://www.youtube.com/watch?v=YlBUCPmkIkQ
Jólin alls staðar – Elly og Vilhjálmur Vilhjálms = https://www.youtube.com/watch?v=xJxMrwfSDMI
Hvít jól – Elly Vilhjálms = https://www.youtube.com/watch?v=GH-s4QhCTME
Jólin koma – Vilhjálmur Vilhjálmsson = https://www.youtube.com/watch?v=s17mmq60rA4
Dansaðu vindur – Eivør = https://www.youtube.com/watch?v=4tKvA1Mw2Kc
Svona eru jólin – Björgvin Halldórsson = https://www.youtube.com/watch?v=WXsqmnRpfVY
Aleinn um jólin – Björgvin Halldórsson = https://www.youtube.com/watch?v=-mTO-nglDcU
Kósíheit par exelans – Baggalútur = https://www.youtube.com/watch?v=L-5waXUBUY8
Föndurstund – Baggalútur = https://www.youtube.com/watch?v=db5oHyk4Lfw
Það koma vonandi jól – Baggalútur = https://www.youtube.com/watch?v=BNhK8fT8qjc
Ég kemst í jólafíling – Baggalútur = https://www.youtube.com/watch?v=w95G1_JlJdI
Leppalúði – Baggalútur = https://www.youtube.com/watch?v=QQfbWURwjbA
Það snjóar – Sigurður Guðmundsson = https://www.youtube.com/watch?v=_2ayXsMXJAg
Nú mega jólin koma fyrir mér – Sigurður Guðmundsson = https://www.youtube.com/watch?v=0E-LV4X8kbU
Jólin eru að koma – Í svörtum fötum = https://www.youtube.com/watch?v=ZQ_iMquaX8Y
Hátíð í bæ – Haukur Morthens = https://www.youtube.com/watch?v=aZwZu_XDhO8
Göngum við í kringum – Haukur Morthens = https://www.youtube.com/watch?v=ZIgRmUucKmA
Gleði og friðarjól – Pálmi Gunnarsson = https://www.youtube.com/watch?v=thWKN2lvkU4
Handa þér – Einar Ágúst og Gunni Óla = https://www.youtube.com/watch?v=t0TERktB9Io
Í hátíðarskapi – Helga Möller = https://www.youtube.com/watch?v=Y_9GFVS3epM
Yfir fannhvíta jörð – Brunaliðið = https://www.youtube.com/watch?v=sgs4XVtHgvk
Hátíð fer að höndum ein – Þrjú á palli = https://www.youtube.com/watch?v=8luG90iifjk
Jólasveinninn kemur í kvöld – Ruth Reginalds = https://www.youtube.com/watch?v=5d1SeyLItG4
Jólakötturinn – Björk = https://www.youtube.com/watch?v=n-n1qZ4Yeg8

`;
